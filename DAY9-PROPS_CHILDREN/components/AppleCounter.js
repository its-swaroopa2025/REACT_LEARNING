
import React, { useState, Fragment } from 'react';
import Button from './Button';
import LeftArrow from 'url:../assets/images/left-arrow.svg';
import RightArrow from 'url:../assets/images/right-arrow.svg';
import AppleBasket from './AppleBasket';

const AppleCounter = () => {

  const totalApples = 10;

  const [rightApples, setRightApplesCount] = useState(0);

  const leftApples = totalApples - rightApples;

  const leftClickHandler = () => {
    if (rightApples > 0) {
      setRightApplesCount(rightApples - 1);
    }
  };

  const rightClickHandler = () => {
    if (leftApples > 0) {
      setRightApplesCount(rightApples + 1);
    }
  };

  return (
    <Fragment>
      <section style={{
        display: "flex",
        justifyContent: "space-between"
      }}>

        <AppleBasket
          appleCount={leftApples}
          basketName="basket 1"
        />

        <Button
          imageUrl={LeftArrow}
          // buttonName="Left Arrow"
          clickHandler={leftClickHandler}
        >
          {/* hello
          function a(){
            console.log("hi")
          
          }
          {
            {
              "hi":"swaroopa"
            }
          } */}

Left Arrow
        </Button>

        <Button
          imageUrl={RightArrow}
          children="Right Arrow"
          clickHandler={rightClickHandler}
        >
          Right Arrow
        </Button>

        <AppleBasket
          appleCount={rightApples}
          basketName="basket 2"
        />

      </section>
    </Fragment>
  );
};

export default AppleCounter;
