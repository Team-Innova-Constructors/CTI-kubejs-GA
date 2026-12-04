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
    }
})