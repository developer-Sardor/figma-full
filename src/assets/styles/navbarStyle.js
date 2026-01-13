import styled from "styled-components"
import bgimg from "../pictures/bg.svg"
export const MainContainer = styled.div`
    width: 85%;
    margin: 0 auto;
`
export  const NavbarContainer = styled.div`
    display: flex;
    margin-top: 47px;
    margin-bottom: 47px;
`

export const NavbarLeft = styled.div`
    flex: 1;
`
export const NavbarRight = styled.div`
    flex: 3;
    display: flex;
    justify-content: space-between;
`

export const NavbarLeftH1 = styled.h1`
    color: #2F2E2E;
font-family: Barlow;
font-size: 42px;
font-style: normal;
font-weight: 600;
line-height: normal;
`

export const NavbarRightH5 = styled.h5`
    color: #2F2E2E;
text-align: center;
font-family: Inter;
font-size: 20px;
font-style: normal;
font-weight: 400;
line-height: normal;
`

export const NavbarImg = styled.img`
width: 24.998px;
height: 21.481px;
`


export const OurServices = styled.div`
    display: grid;
    grid-template-areas: "auto auto auto";
`

export const Planning = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-top: 25px;
    margin-bottom: 50px;
`
export const Planningh5 = styled.h5`
    color: #2F2E2E;
text-align: center;
font-family: "Playfair Display";
font-size: 27px;
font-style: normal;
font-weight: 900;
line-height: normal;
margin-bottom: 5px;
`

export const PlanningP = styled.p`
    color: #2F2E2E;
text-align: center;
font-family: "Playfair Display";
font-size: 16px;
font-style: normal;
font-weight: 400;
line-height: normal;
`

export const GridPictures = styled.div`
    display: grid;
    grid-template-areas: "auto auto auto";
    gap: 120px;
    margin-bottom: 60px;
`

export const Person = styled.div`
    display: grid;
    grid-template-areas: "auto auto";
    align-items: center;
    gap: 160px;
    margin-bottom: 60px;
`

export const PersonInside = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`
export const BgImg = styled.div`
    background-image: url(${bgimg});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    height: 779px;
    display: flex;
    align-items: center;
div{
    width: 691px;
    height: 550px;
    background: linear-gradient(91deg, rgba(244, 246, 245, 0.90) -7.89%, rgba(255, 255, 255, 0.90) 132.55%);
   display: flex;
   flex-direction: column;
    justify-content: center;
    align-items: center;
    padding-left: 100px;
}
div h1{
      color: #2F2E2E;
font-family: "Playfair Display";
font-size: 51px;
font-style: normal;
font-weight: 900;
line-height: normal;
padding-bottom: 10px;
}
div p{
  color: #2F2E2E;
font-family: Inter;
font-size: 32px;
font-style: normal;
font-weight: 200;
line-height: normal;
}
`

export const Footer = styled.div`
    display: flex;
    background-color: #2E2F32;
    color: white;
    margin-top: 47px;
.footer1{
    flex: 3;
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-left: 150px;
    padding: 60px 0px 50px 0px;
}
.footer1 h1{
    color: #FAFAFA;
font-family: Barlow;
font-size: 42px;
font-style: normal;
font-weight: 600;
line-height: normal;
margin-bottom: 10px;
}
.footer1 p{
    color: #FAFAFA;
font-family: Inter;
font-size: 17px;
font-style: normal;
font-weight: 400;
line-height: 29px;
margin-bottom: 25px;
}
.footer1 img{
    fill: #FAFAFA;
    margin-right: 20px;
}
.footer2{
    flex: 2;
    padding: 70px 0px 50px 0px;
}
.footer2 h5{
    color: #FAFAFA;
font-family: Inter;
font-size: 24px;
font-style: normal;
font-weight: 900;
line-height: normal;
margin-bottom: 10px;
}
.footer2 p{
    color: #FAFAFA;
font-family: Inter;
font-size: 17px;
font-style: normal;
font-weight: 400;
line-height: 21px;
}
.footer3{
    flex: 1;
    padding: 70px 0px 50px 0px;
}
.footer3 h2{
    color: #FAFAFA;
font-family: Inter;
font-size: 24px;
font-style: normal;
font-weight: 900;
line-height: normal;
margin-bottom: 10px;
}
.footer3 h6{
    color: #FAFAFA;
font-family: Inter;
font-size: 17px;
font-style: normal;
font-weight: 400;
line-height: normal;
}
.footer4{
    flex: 3;
    padding: 70px 0px 40px 0px;
}
.footer4 h4{
    color: #FAFAFA;
font-family: Inter;
font-size: 24px;
font-style: normal;
font-weight: 900;
line-height: normal;
margin-bottom: 5px;
}


`
