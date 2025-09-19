import React from "react";
import "/src/index.css";
import Card from "./Card";
export default class AllCard extends React.Component {
 
  render() {

    

let arrayOfObj=[
    {imgSrc:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=69.5",altName:"CHKZINGER",header:"FREE VEG ZINGER",para1:"min.order value 499", para2:"Lorem ipsum",buttNmae:"Apply"},
    {imgSrc:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=69.5",altName:"CHKZINGER",header:"FREE VEG ZINGER",para1:"min.order value 499", para2:"Lorem ipsum",buttNmae:"Apply"},
    {imgSrc:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=69.5",altName:"CHKZINGER",header:"FREE VEG ZINGER",para1:"min.order value 499", para2:"Lorem ipsum",buttNmae:"Apply"},
    {imgSrc:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=69.5",altName:"CHKZINGER",header:"FREE VEG ZINGER",para1:"min.order value 499", para2:"Lorem ipsum",buttNmae:"Apply"},
    {imgSrc:"https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/VEGZINGER.jpg?ver=69.5",altName:"CHKZINGER",header:"FREE VEG ZINGER",para1:"min.order value 499", para2:"Lorem ipsum",buttNmae:"Apply"}

];

  
    
    return (
      <>
      <div className="allCardsArrange">
            {
          arrayOfObj.map((element, index) => (
            <Card
              key={index}
              imgSrc={element.imgSrc}
              altName={element.altName}
              header={element.header}
              para1={element.para1}
              para2={element.para2}
              buttNmae={element.buttNmae}
            />

          ))}
          
          </div>
          </>
          
    );
  }
}