import React from "react";

import ImageContent from "../Components/ImageContent";

//Images
import odyssey_1 from "../assets/images/events/odyssey_1.jpg";
import odyssey_2 from "../assets/images/events/odyssey_2.jpg";
import odyssey_3 from "../assets/images/events/odyssey_3.jpg";

// components
import ImageContainer from "../Components/ImageContainer";

const AXIS_INSTAGRAM = "https://www.instagram.com/sfuaxisconsulting";

const OdysseyMentorship = () => {
   return (
      <section className="w-[100%] m-auto text-center flex flex-col gap-[1rem] lg:gap-[3rem]">
         <h3>Odyssey Mentorship Program 2025/2026</h3>
         <div className="flex flex-col lg:flex-row gap-[1rem]">
            <ImageContainer
               Header={"Asynchronous Curriculum"}
               Body={
                  "Learn about consulting, project management, networking, and more with an experienced industry mentor"
               }
               CTA={"Start your Odyssey Journey"}
               Image={odyssey_2}
               clickTo={AXIS_INSTAGRAM}></ImageContainer>
            <ImageContainer
               Header={"3 Pillar Events"}
               Body={
                  <ul>
                     <li>Event 1: Kick-off & Meeting your Mentor</li>
                     <li>Event 2: Resume Roast & Networking Rotations</li>
                     <li>Event 3: Case Interview Walkthrough</li>
                  </ul>
               }
               CTA={"Start your Odyssey Journey"}
               Image={odyssey_1}
               clickTo={AXIS_INSTAGRAM}></ImageContainer>
         </div>
         <ImageContent
            Header="Ready to Discover your True Potential?"
            Body="Tailored Mentorship, Industry Foundations, Professional Connections, and Real-World Experience"
            ButtonText="Learn More"
            Image={odyssey_3}
            AltText={"Axis Consulting Odyssey Mentorship Program, a mentee learning from mentors"}
            clickTo="https://www.instagram.com/p/DO_1xR_EpIP/?utm_source=ig_web_copy_link&igsh=MWZkbnI3bzlkNnI4cw=="
         />
      </section>
   );
};

export default OdysseyMentorship;
