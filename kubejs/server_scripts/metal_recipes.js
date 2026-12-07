ServerEvents.recipes(event => {
    function addOreMelting(inputItem, result, temp, time, rate) {
        let ingredient = {item: inputItem};
        event.custom({
            type: "tconstruct:ore_melting",
            ingredient: ingredient,
            result: result,
            temperature: temp,
            time: time,
            rate: rate
        });
    }
    function addCastingTable(fluid_name, fluid_amount, cast, result, consumeCast, time) {
        let recipe = {
            "type": "tconstruct:casting_table",
            "fluid": {
                "name": fluid_name,
                "amount": fluid_amount
            },
            "result": result,
            "cooling_time": time
        };
        if (cast !== null) {
            recipe["cast"] = cast.startsWith('#') ? {"tag": cast.substring(1)} : {"item": cast};
            recipe["cast_consumed"] = consumeCast;
        }
        event.custom(recipe);
    }
    function addMelting(item, fluid, amount, temp, time) {
        event.custom(
            {
                "type": "tconstruct:melting",
                "ingredient": {
                    "item": item
                },
                "temperature": temp,
                "time": time,
                "result": {
                    "fluid": fluid,
                    "amount": amount
                }
            }
        )
    }
    for(let entry of metal_property){
        addOreMelting(getRefinedMetal(entry.id),{fluid:getMoltenMetal(entry.id),amount:360},entry.meltingPoint,100,"metal")
        event.recipes.cti.electrolyser_electrode_wear(
            getCrushedRawMetal(entry.id),
            1,4,
            Item.of("thermal:rich_slag").withChance(0.5),
            getRefinedMetal(entry.id)
        )
        event.recipes.cti.electrolyser_electroplating(
            Fluid.of("minecraft:lava",100),"cathode",
            getCrushedRawMetal(entry.id),getRefinedMetal(entry.id)
        )
        addCastingTable(getMoltenMetal(entry.id),46080,"kubejs:dense_plate_cast",getDenseMetalPlate(entry.id),false,2000)
        addMelting(getDenseMetalPlate(entry.id),getMoltenMetal(entry.id),46080,entry.meltingPoint,2000)
    }
})