const saltProperties = {
    LiCl: {
        id:"lithium_chloride",
        melting_point:900
    }
}

function getSolidSalt(id){
    return "kubejs:"+id
}
function getMoltenSalt(id){
    return "kubejs:molten_"+id
}
function getAqueousSalt(id){
    return "kubejs:aqueous_"+id
}
