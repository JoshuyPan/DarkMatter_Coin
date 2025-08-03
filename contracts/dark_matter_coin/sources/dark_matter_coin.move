module dark_matter_coin::dm{

    use sui::coin;
    use sui::balance::Balance;
    use sui::url::new_unsafe_from_bytes;
    use sui::coin::TreasuryCap;
    use sui::clock::Clock;
    use sui::clock::timestamp_ms;

    const EInvalidAmount: u64 = 0;
    const ESupplyExceeded: u64 = 1;
    const ETokenLocked: u64 = 2;
    

    public struct DM has drop {}

    public struct MintCapability has key {
        id: UID,
        treasury: TreasuryCap<DM>,
        total_minted: u64
    }

    public struct Locker has key, store {
        id: UID,
        unlock_date: u64,
        balance: Balance<DM>
    }

    const TOTAL_SUPPLY: u64 = 1_000_000_000_000_000_000;
    const INITIAL_SUPPLY: u64 = 900_000_000_000_000_000;

    fun init(otw: DM, ctx: &mut TxContext) {
        let ( treasury, metadata) = coin::create_currency(
            otw, 
            9, 
            b"DM", 
            b"DarkMatter", 
            b"In-game currency for Chibs. Can be exchanged for upgrades, equip, lands and much more", 
            option::some(new_unsafe_from_bytes(b"https://i.ibb.co/1G7ZV4HY/dark-Matter.jpg")), 
            ctx);

        let mut mint_cap = MintCapability { 
            id: object::new(ctx), 
            treasury: treasury,
            total_minted: 0 };
        mint( &mut mint_cap, INITIAL_SUPPLY, ctx.sender(), ctx);
        transfer::public_freeze_object(metadata);
        transfer::transfer(mint_cap, ctx.sender())
    }
    
    public fun mint(
        mint_cap: &mut MintCapability,
        amount: u64,
        recipient: address,
        ctx: &mut TxContext
    ){
        let coin = mint_internal( mint_cap, amount, ctx);
        transfer::public_transfer(coin, recipient);
    }

    public fun mint_locked(
        mint_cap: &mut MintCapability,
        amount: u64,
        recipient: address,
        duration: u64,
        clock: &Clock,
        ctx: &mut TxContext
    ){
        let coin = mint_internal( mint_cap, amount, ctx);
        let start_date = clock.timestamp_ms();
        let unlock_date = start_date + duration;
        let locker = Locker {
            id: object::new(ctx),
            unlock_date: unlock_date,
            balance: coin::into_balance(coin)
        };

        transfer::public_transfer(locker, recipient);
    }

    entry fun withdraw_locked(
        locker: Locker,
        clock: &Clock,
        ctx: &mut TxContext
    ) : u64 {
        let Locker {
        id,
        unlock_date,
        mut balance
        } = locker;
        assert!(clock.timestamp_ms() >= unlock_date, ETokenLocked);

        let locked_balance_value = balance.value();

        transfer::public_transfer(
            coin::take(
                &mut balance,
                locked_balance_value,
                ctx
            ), ctx.sender());
        
        balance.destroy_zero();
        object::delete(id);
        locked_balance_value
    }

    fun mint_internal(
        mint_cap: &mut MintCapability,
        amount: u64,
        ctx: &mut TxContext
    ): coin::Coin<DM> {
        assert!(amount > 0, EInvalidAmount);
        assert!(mint_cap.total_minted + amount <= TOTAL_SUPPLY, ESupplyExceeded);

        let coin = coin::mint(&mut mint_cap.treasury, amount, ctx);
        mint_cap.total_minted = mint_cap.total_minted + amount;
        coin
    }

    #[test_only]
    use sui::test_scenario;

    #[test]
    fun test_init(){
        let publisher = @0xAA1;
        let mut scenario = test_scenario::begin(publisher);
        {
            let otw = DM{};
            init(otw, scenario.ctx());
        };
        scenario.next_tx(publisher);
        {
            let mint_cap = scenario.take_from_sender<MintCapability>();
            let dark_matter = scenario.take_from_sender<coin::Coin<DM>>();

            assert!(mint_cap.total_minted == INITIAL_SUPPLY, EInvalidAmount);
            assert!(dark_matter.balance().value() == INITIAL_SUPPLY, EInvalidAmount);
            scenario.return_to_sender(mint_cap);
            scenario.return_to_sender(dark_matter);
        };

        scenario.next_tx(publisher);
        {
            let mut mint_cap = scenario.take_from_sender<MintCapability>();

            mint( &mut mint_cap, 100_000_000_000_000_000, scenario.ctx().sender(), scenario.ctx());
            assert!(mint_cap.total_minted == TOTAL_SUPPLY, EInvalidAmount);

            scenario.return_to_sender(mint_cap);
        };

        test_scenario::end(scenario);
    }

    #[test]
    fun test_locked_tokens(){
        let publisher = @0xAA1;
        let bob = @0xB0B;
        let durationMs = 60000; //1 minute
        let amount = 100_000_000_000_000_000;

        let mut scenario = test_scenario::begin(publisher);
        {
            let otw = DM{};
            init(otw, scenario.ctx());
        };
        scenario.next_tx(publisher);
        {
            let mut mint_cap = scenario.take_from_sender<MintCapability>();
            let clock = sui::clock::create_for_testing(scenario.ctx());
            mint_locked(&mut mint_cap,amount,bob,durationMs, &clock, scenario.ctx());
            assert!(mint_cap.total_minted == TOTAL_SUPPLY);
            scenario.return_to_sender(mint_cap);
            clock.destroy_for_testing();
        };
        scenario.next_tx(bob);
        {
            let locker = scenario.take_from_sender<Locker>();
            let clock = sui::clock::create_for_testing(scenario.ctx());
            assert!(locker.unlock_date == clock.timestamp_ms() + durationMs);
            assert!(locker.balance.value() == amount);
            scenario.return_to_sender(locker);
            clock.destroy_for_testing();
        };
        
        scenario.end();
    }

    #[test]
    fun test_locked_tokens_withdraw(){
        let publisher = @0xAA1;
        let bob = @0xB0B;
        let durationMs = 60000; //1 minute
        let amount = 10_000_000_000_000_000;

        let mut scenario = test_scenario::begin(publisher);
        {
            let otw = DM{};
            init(otw, scenario.ctx());
        };
        scenario.next_tx(publisher);
        {
            let mut mint_cap = scenario.take_from_sender<MintCapability>();
            let clock = sui::clock::create_for_testing(scenario.ctx());
            mint_locked(&mut mint_cap,amount,bob,durationMs, &clock, scenario.ctx());
            scenario.return_to_sender(mint_cap);
            clock.destroy_for_testing();
        };
        scenario.next_tx(bob);
        {
            let locker = scenario.take_from_sender<Locker>();
            let balance = locker.balance.value();
            let mut clock = sui::clock::create_for_testing(scenario.ctx());
            clock.increment_for_testing(durationMs);
            let amount_withdraw = withdraw_locked(locker, &clock, scenario.ctx());
            assert!(amount_withdraw == balance);
            clock.destroy_for_testing();
        };
        
        scenario.end();
    }

    #[test]
    #[expected_failure(abort_code = dark_matter_coin::dm::ETokenLocked)]
    fun test_locked_tokens_reverts(){
        let publisher = @0xAA1;
        let bob = @0xB0B;
        let durationMs = 60000; //1 minute
        let amount = 10_000_000_000_000_000;

        let mut scenario = test_scenario::begin(publisher);
        {
            let otw = DM{};
            init(otw, scenario.ctx());
        };
        scenario.next_tx(publisher);
        {
            let mut mint_cap = scenario.take_from_sender<MintCapability>();
            let clock = sui::clock::create_for_testing(scenario.ctx());
            mint_locked(&mut mint_cap,amount,bob,durationMs, &clock, scenario.ctx());
            scenario.return_to_sender(mint_cap);
            clock.destroy_for_testing();
        };
        scenario.next_tx(bob);
        {
            let locker = scenario.take_from_sender<Locker>();
            let clock = sui::clock::create_for_testing(scenario.ctx());
            withdraw_locked(locker, &clock, scenario.ctx());
            clock.destroy_for_testing();
        };
        
        scenario.end();
    }
}

