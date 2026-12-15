export const pi=3.14;
export function add(a, b)
{
    return a+b;

}
//default export only one in one module
export default function area(r){
    return Math.PI * r * r;
}

//export default area= (r)=>Math.PI * r * r