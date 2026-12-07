let metal_property = [
    {
        id:"iron",
        meltingPoint:800
    },
    {
        id:"tin",
        meltingPoint:225
    },
    {
        id:"nickel",
        meltingPoint:950
    },
    {
        id:"silver",
        meltingPoint:790
    },
    {
        id:"lead",
        meltingPoint:330
    },
    {
        id:"gold",
        meltingPoint:700
    },
    {
        id:"copper",
        meltingPoint:500
    },
    {
        id:"zinc",
        meltingPoint:420
    },
    {
        id:"uranium",
        meltingPoint:830
    },
    {
        id:"osmium",
        meltingPoint:950
    }
]

function getRefinedMetal(id){
    return "kubejs:refined_raw_"+id
}
function getCrushedRawMetal(id){
    return "create:crushed_raw_"+id
}
function getMoltenMetal(id){
    return "tconstruct:molten_"+id
}
function getDenseMetalPlate(id){
    return "kubejs:"+id+"_dense_plate"
}