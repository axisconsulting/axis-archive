import React from "react";
import Title from "../Components/Title";
import ImageContent from "../Components/ImageContent";
import clientImage from "../assets/images/Clients.png";
import ourClients from "../assets/images/OurClients.png";
import ClientContent from "../Components/ClientContent";

/* Client Images*/
import Ark from "../assets/images/clients/ark_renewable_energy.png";
import Teck from "../assets/images/clients/teck.svg";
import BC_Recycling from "../assets/images/clients/bw_bc_recycling_coucil.png";
import CIL from "../assets/images/clients/bw_civic_innovation_lab.png";

function Clients() {
   return (
      <div className=" lg:w-[70%] w-[85%] max-h-100 m-auto flex flex-col mt-[5%] gap-[5rem] lg:gap-[10rem]">
         <Title
            Header="Our Clients"
            Body="We have worked with a variety of clients from different industries. Here are some of the clients we have worked with."
         />
         <section className="flex flex-col gap-[5rem] lg:gap-[3rem]">
            <ClientContent
               Title="Ark Renewable Energy"
               Body="Ark, a hyper-growth startup in the renewable energy industry, serves residential and commercial clients, leveraging the EPC (Engineering, Procurement, and Construction) model in construction to facilitate greener home development."
               Image={Ark}
               AltText="Ark Renewable Energy (Ark), a hyper-growth startup in the renewable energy industry, reaching $10 million in revenue in 2024. The organization serves residential and commercial clients, leveraging the EPC (Engineering, Procurement, and Construction) model in construction to facilitate greener home development."
            />
            <ClientContent
               Title="Teck Resources"
               Body="Teck is a leading Canadian resources company focusing on producing the metals essential for energy transition. Established in 1913, Teck leads the mining industry in sustainably extracting resources the world needs to enable development."
               Image={Teck}
               AltText="Teck Resources (Teck) is a leading Canadian resources company focusing on producing the metals essential for energy transition. Established in 1913, Teck leads the mining industry in sustainably extracting resources the world needs to enable development. Red Dog is one of Teck's mine sites located in the Alaskan grounds, owned by the local Indigenous corporation, NANA Regional Corporation."
               imageWidth={"200px"}
            />
            <ClientContent
               Title="Recycling Council of British Columbia"
               Body="RCBC is Canada's longest-serving recycling council dedicated to providing the most up-to-date recycling information to residents across BC, while leading research and policy advocacy for circular economy initiatives."
               Image={BC_Recycling}
               AltText="Founded in 1974, the Recycling Council of British Columbia (RCBC) is Canada's longest-serving recycling council dedicated to providing the most up-to-date recycling information to residents across BC, while leading research and policy advocacy for circular economy initiatives. Through services like the Recycling Hotline and its online Recyclepedia database, RCBC provides crucial information for over 200,000 inquiries yearly."
            />
            <ClientContent
               Title="Civic Innovation Lab"
               Body="Burnaby-based research institute partnership between Simon Fraser University (SFU) and the City of Burnaby, aimed at providing a permanent base to drive solutions that advance community engagement and well-being."
               Image={CIL}
               AltText="Burnaby-based research institute partnership between Simon Fraser University (SFU) and the City of Burnaby (CoB), aimed at providing a permanent base to drive solutions that advance community engagement and well-being. Since its inception in 2022, the Lab has found early success, scaling from 0 to 15 projects in six months and over 20 total projects to date."
            />
         </section>

         <section className="e text-center gap-[2rem] w-fit h-fit flex flex-col ">
            <h3>Our Clients We've worked with</h3>
            <img src={ourClients} className="w-full h-full object-cover" alt="Our Clients" />
         </section>
         <div className="w-[100%] h-[100%] overflow-hidden">
            <ImageContent
               Header="Want to work with us?"
               Body="Let's get in touch"
               ButtonText="Contact Us"
               execute={() => {
                  const email = "axismd@sfu.ca";
                  navigator.clipboard.writeText(email).then(() => {
                     alert("Email copied to clipboard!");
                  });
               }}
               Image={clientImage}
               AltText="Organization"
            />
         </div>
      </div>
   );
}

export default Clients;
