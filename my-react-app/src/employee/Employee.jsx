import {Component} from "react";
class Employee extends Component{
    constructor(){
        super();
        this.state={
            "id":100001,
            "name":"rita verma",
            "salary":20000,
            "dob":"11-12-2000"
        }
    }
    changeEmpState=()=>{
        this.setState({
            "id":100002,
            "name":"sita verma",
            "salary":90000,
            "dob":"21-1-1998"
        })
    }
    render()
    {
        return(
            <>
            <div className="bg-info text-warning p-5 border-secondary w-50 m-5" style={{"textAlign":"left", "borderRadius":"10pt"}}>
            <h2>Employee Component</h2>
            <div> id is {this.state.id}</div>
            <div>name is {this.state.name}</div>
            <div>salary is {this.state.salary}</div>
            <div>dob is {this.state.dob}</div>
            <br />
            <div><button type="button" className="btn btn-info" onClick={this.changeEmpState}>Change Employee</button></div>
            </div>
            </>
        )
    }
}
export default Employee;