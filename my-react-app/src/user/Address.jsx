import {Component} from "react";
class Address extends Component{
    render(){
        return(
            <>
            <h3>Address Component</h3>
            <div style={{"border":"solid 3pt red", "padding":"10pt"}}>
                <p>Address 1</p>
            <div> id {myaddress[0].addr_id}</div>
            <div> location {myaddress[0].location}</div>
            <div> city {myaddress[0].city}</div>
            <div> id {myaddress[0].state}</div>
            </div>

            <div style={{"border":"solid 3pt red", "padding":"10pt"}}>
                <p>Address 2</p>
            <div> id {myaddress[1].addr_id}</div>
            <div> location {myaddress[1].location}</div>
            <div> city {myaddress[1].city}</div>
            <div> id {myaddress[1].state}</div>
            </div>
            </>
        )
    }
}
export default Address;
const myaddress=[
    {
        "addr_id":10009,
        "city": "ghaziabad",
        "location":"abes college",
        "state":"UP"
    },
    {
       "addr_id":10003,
        "city": "Greater Noida",
        "location":"abes college",
        "state":"UP" 
    },
]