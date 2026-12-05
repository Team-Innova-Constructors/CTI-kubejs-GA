const saltProperties = {
    LiCl: {
        id:"lithium_chloride",
        melting_point:900,
        soluble:true
    },
    Co2O3: {
        id:"cobalt_oxide",
        melting_point:1300,
        soluble:false
    },
    CoO: {
        id:"cobalt_monoxide",
        melting_point:1300,
        soluble:false
    },
    Li2O: {
        id:"lithium_oxide",
        melting_point:500,
        soluble:false
    },
    LiCoO2: {
        id:"lithium_cobalt_oxides",
        melting_point:1300,
        soluble:false
    },
    NaCl: {
        id:"sodium_chloride",
        melting_point:880,
        soluble:true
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
