import Price from "./Price";

export default interface Product{
    id ?: number,
    name : string,
    description : string,
    image : string,
    categoryId : number,
    status : boolean,
    createdAt : Date ,
    updatedAt : Date,
    tags : string[],
    ingredients : number[],
    prices ?: Price[] ,
    isNew ?: boolean
}