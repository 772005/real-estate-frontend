import React from 'react'
import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel,
    AccordionItemState
} from 'react-accessible-accordion'
import 'react-accessible-accordion/dist/fancy-example.css'
import {MdOutlineArrowDropDown} from 'react-icons/md'
import './Value.css'
import data from '../../utils/accordion'

const Value = () => {

    const [className, setClassName] = React.useState(null);

  return (
    <div>
      <section className="v-wrapper">
        <div className="paddings innerWidth flexCenter v-container">

            {/* Left Side */}
            <div className="v-left">
                <div className="image-container">
                    <img src="./value.png" alt="value img" />
                </div>
            </div>

            {/* Right Side */}
            <div className="flexColStart v-right">
                <span className='orangeText'>Our Value</span>
                <span className='primaryText'>Value We Give to You</span>
                <span className='secondaryText'>We always prioritize your satisfaction and trust.
                    <br />
                    Our experts are here to help you to live your best life.
                </span>

                <Accordion className='accordion'
                allowMultipleExpanded = {false}
                preExpanded={[0]}>
                    {
                        data.map((item, i) => {
                            return (
                                <AccordionItem className={`accordionItem ${className}`} key={i} uuid={i}>

                                    <AccordionItemHeading>

                                        <AccordionItemButton className='flexCenter accordionButton'>

                                            <AccordionItemState>
                                                {({ expanded }) =>
                                                    expanded
                                                        ? setClassName("expanded")
                                                        : setClassName("collapsed")
                                                }
                                            </AccordionItemState>

                                            <div className="flexCenter icon">{item.icon}</div>
                                            <span className="primaryText">{item.heading}</span>
                                            <div className='flexCenter icon'><MdOutlineArrowDropDown size={20} /></div>
                                        </AccordionItemButton>
                                    </AccordionItemHeading>

                                    <AccordionItemPanel>
                                        <p className="secondaryText">{item.detail}</p>
                                    </AccordionItemPanel>
                                </AccordionItem>
                            )
                        })
                    }
                </Accordion>
            </div>
        </div>
      </section>
    </div>
  )
}

export default Value
