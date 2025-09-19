import React from "react";
import "/src/index.css";
export default class Card extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    console.log(this.props);
    
    return (
      <>
        <div>
            <div className="card">
            <img src={this.props.imgSrc} alt={this.props.altName} />
          <div className="card-body">
            <h1>{this.props.header}</h1>
            <p>{this.props.para1}</p>
            <p>{this.props.para2}</p>
            <button>{this.props.buttNmae}</button>
          </div>
        </div>
        </div>
      </>
    );
  }
}