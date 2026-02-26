import React from 'react';

class Child extends React.Component {
    render() {
        return(
            <div>
                <h2>{this.props.name}</h2>
                <h4>Price: {this.props.price}</h4>
                <button onClick={()=>{this.props.get("Hello")}}>Send Data</button>
            </div>
        )
    }
}

export default Child;