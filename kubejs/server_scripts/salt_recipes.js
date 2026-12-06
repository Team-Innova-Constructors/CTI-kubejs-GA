ServerEvents.recipes(event => {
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
    function addAlloy(inputs, temperature, conditions, result, amount) {
        let recipe = {
            type: "tconstruct:alloy",
            inputs: inputs,
            result: {
                fluid: result,
                amount: amount
            },
            temperature: temperature
        }
        if (conditions) {
            recipe.conditions = conditions
        }
        event.custom(recipe)
    }


    Object.entries(saltProperties).forEach(([entry,property]) => {
        if (property.soluble){
            event.recipes.create.mixing(
                Item.of(getSolidSalt(property.id),10),
                [
                    Fluid.of(getAqueousSalt(property.id),1000)
                ]
            ).heated()
            event.recipes.create.mixing(
                Fluid.of(getAqueousSalt(property.id),1000),
                [
                    Fluid.of("minecraft:water",1000),
                    Item.of(getSolidSalt(property.id),10)
                ]
            )
        }
        addMelting(getSolidSalt(property.id),getMoltenSalt(property.id),100,property.melting_point,40)
        addCastingTable(getMoltenSalt(property.id),100,null,getSolidSalt(property.id),false,10)
    })

    event.recipes.cti.electrolyser_anode(
        Fluid.of(getMoltenSalt(saltProperties.LiCl.id),5),
        [
            Fluid.of("mekanism:chlorine",10),
        ],
        8,17500
    )
    event.recipes.cti.electrolyser_cathode(
        Fluid.of(getMoltenSalt(saltProperties.LiCl.id),5),
        [
            Fluid.of("mekanism:lithium",10),
        ],
        8,17500
    )
    event.recipes.cti.electrolyser_anode(
        Fluid.of(getMoltenSalt(saltProperties.Li2O.id),5),
        [
            Fluid.of("mekanism:oxygen",5),
        ],
        8,17500
    )
    event.recipes.cti.electrolyser_cathode(
        Fluid.of(getMoltenSalt(saltProperties.Li2O.id),5),
        [
            Fluid.of("mekanism:lithium",10),
        ],
        8,17500
    )

    addAlloy(
        [
            {
                fluid:getMoltenSalt(saltProperties.Li2O.id),
                amount:100
            },
            {
                fluid:getMoltenSalt(saltProperties.Co2O3.id),
                amount:100
            }
        ],1400,null,getMoltenSalt(saltProperties.LiCoO2.id),200
    )

    event.recipes.immersiveengineering.blast_furnace(getSolidSalt(saltProperties.Co2O3.id),"tconstruct:cobalt_ingot").time(1200)
    event.recipes.immersiveengineering.blast_furnace(getSolidSalt(saltProperties.Co2O3.id),getSolidSalt(saltProperties.CoO.id)).time(10)
    event.recipes.immersiveengineering.blast_furnace(getSolidSalt(saltProperties.Li2O.id),"mekanism:dust_lithium").time(5)
})