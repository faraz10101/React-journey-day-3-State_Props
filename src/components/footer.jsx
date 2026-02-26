import React from 'react';
import FOOTERLOGO from '../images/footer.jpg'


class Details extends React.Component{
    render() {
        return(
            <div>
                <img src={FOOTERLOGO} width='250' alt="" />
            </div>
        )
    }
}

class Footer extends React.Component {
    render(){
        return(
            <div>
                <h1>Hello, this is footer section</h1>
            </div>
        )
    }
}

export{
    Details,
    Footer
}