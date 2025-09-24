import {Machine} from '../model/machine.entity.js'
//al importar el Machine.entity de la subcarpeta model, tienes que colocarlo siempre entre llaves {}


export class MachineAssembler {
    static toEntitiesFromResponse(response){
        const cartas = response.data;
        return cartas.map((carta)=> this.toEntitiesFromResource(carta));
    }
    static toEntitiesFromResource(resource){
        return new Machine({
            name:resource.name,
            region:resource.region,
            capital:resource.capital,
            population:resource.population,
            languages:resource.languages,
            currencies:resource.currencies,
            flags:resource.flags?.png,
            maps:resource.maps,


            //image:resource.image?.medium,

        })
    }
}
