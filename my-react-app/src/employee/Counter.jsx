import {Component} from "react";

class Counter extends Component{
    constructor(){
        super()
        this.state={
            c:0,
            d:10,
            timecount:0,
            time: new Date().toLocaleTimeString()
        }
        this.clock();
    }
    increment=()=>{
        this.setState({
            c:this.state.c+1
        })
    }
    decrement=()=>{
        this.setState({
            d:this.state.d-1
        })
    }
    timer=()=>{
        setInterval(()=>{
            this.setState({
                timecount:this.state.timecount+1
            })

        }, 1000)
    }
    clock=()=>{
        setInterval(()=>{
            this.setState({
                time:new Date().toLocaleTimeString()
            })
        }, 1000)
    }
    render(){
        return (
            <div className="container row">
            <div className="col border-primary text-info bg-info p-5 m-5 w-75">
                Count is {this.state.c}
                <input type="button" onClick={this.increment} value="increment" className="btn btn-primary ms-5"></input>

            </div>

             <div className="col border-primary text-info bg-info p-5 m-5 w-75">
                Count is {this.state.d}
                <input type="button" onClick={this.decrement} value="decrement" className="btn btn-primary ms-5"></input>

            </div>
            <div className="col border-primary text-info bg-info p-5 m-5 w-75">
                Timer {this.state.timecount}
                <input type="button" onClick={this.timer} value="timer" className="btn btn-primary ms-5"></input>

            </div>

               <div className="col border-primary text-info bg-info p-5 m-5 w-75">
                Clock {this.state.time}
               

            </div>

            </div>
        )
    }
}
export default Counter; 