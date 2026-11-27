ServerEvents.recipes(event => {
    event.recipes.immersiveengineeringBlastFurnaceFuel('thermal:tar').time(600)
    event.recipes.immersiveengineeringBlastFurnaceFuel('gobber2:gobber2_foo').time(24000)
    event.recipes.immersiveengineeringBlastFurnaceFuel('gobber2:gobber2_foo_nether').time(36000)
    event.recipes.immersiveengineeringBlastFurnaceFuel('gobber2:gobber2_foo_end').time(48000)
    event.recipes.immersiveengineeringBlastFurnace('thermal:steel_ingot', 'minecraft:iron_ingot', 'immersiveengineering:slag').time(300)
    event.recipes.immersiveengineeringBlastFurnace('immersiveengineering:storage_steel', 'minecraft:iron_block', '9x immersiveengineering:slag').time(2400)

    event.custom({
        "type": "immersiveengineering:refinery",
        "energy": 480,
        "input0": {
            "amount": 40,
            "tag": "forge:benzene"
        },
        "catalyst": {
            "item": "etshtinker:activated_chroma_plate"
        },
        "result": {
            "amount": 10,
            "fluid": "kubejs:radical_initiator"
        }
    })
    event.custom({
        "type": "immersiveengineering:refinery",
        "energy": 960,
        "input0": {
            "amount": 20,
            "tag": "kubejs:co2"
        },
        "input1": {
            "amount": 20,
            "tag": "forge:hydrogen"
        },
        "catalyst": {
            "item": 'thermal:copper_plate'
        },
        "result": {
            "amount": 20,
            "fluid": "kubejs:ch3oh"
        }
    })
    event.custom({
        "type": "immersiveengineering:refinery",
        "energy": 480,
        "input0": {
            "amount": 20,
            "tag": "kubejs:ch3oh"
        },
        "catalyst": {
            "item": 'thermal:silver_plate'
        },
        "result": {
            "amount": 20,
            "fluid": "kubejs:hcho"
        }
    })
    event.custom({
        "type": "immersiveengineering:refinery",
        "energy": 480,
        "input0": {
            "amount": 50,
            "tag": "kubejs:ch3oh"
        },
        "catalyst": {
            "item": 'tinkerscalibration:corundum'
        },
        "result": {
            "amount": 50,
            "fluid": "kubejs:dme"
        }
    })

    event.custom({
        "type": "immersiveengineering:fermenter",
        "energy": 6400,
        "fluid": {
            "amount": 160,
            "fluid": "kubejs:methane"
        },
        "input": {
            "item": "mekanism:bio_fuel"
        },
        "result": {
            "item": "mekanism:substrate",
            "count": 4
        }
    })
    event.custom({
        "type": "immersiveengineering:refinery",
        "energy": 720,
        "input0": {
            "amount": 40,
            "tag": "kubejs:hcho"
        },
        "input1": {
            "amount": 20,
            "tag": "kubejs:phenol"
        },
        "result": {
            "amount": 30,
            "fluid": "immersiveengineering:phenolic_resin"
        }
    })


    event.custom({
        "type": "immersiveengineering:refinery",
        "energy": 480,
        "input0": {
            "amount": 50,
            "tag": "forge:ethanol"
        },
        "catalyst": {
            "item": "twilightforest:fiery_ingot"
        },
        "result": {
            "amount": 50,
            "fluid": "mekanism:ethene"
        }
    })


    event.replaceInput({id: 'immersiveengineering:crafting/rs_engineering'}, '#forge:ingots/copper', 'create:copper_casing')
    event.replaceInput({id: 'immersiveengineering:crafting/light_engineering'}, '#forge:ingots/copper', 'create:andesite_casing')
    event.replaceInput({id: 'immersiveengineering:crafting/heavy_engineering'}, '#forge:ingots/electrum', 'create:brass_casing')

    event.recipes.immersiveengineering.arc_furnace('4x kubejs:silicon_carbide', 'kubejs:pure_silicon', ['#forge:dusts/coal'])
    event.recipes.immersiveengineering.arc_furnace('2x kubejs:silicon_carbide', '#forge:silicon', ['#forge:dusts/coal'])
    event.recipes.immersiveengineering.arc_furnace('kubejs:silicon_carbide', '#forge:sand', ['#forge:dusts/coal'])
    event.recipes.immersiveengineering.arc_furnace('2x aether_redux:refined_sentrite','kubejs:sentrite',['thermal:steel_dust','#thermal:glass/hardened'])

})