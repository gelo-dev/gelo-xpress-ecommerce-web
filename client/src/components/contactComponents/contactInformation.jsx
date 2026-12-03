import {
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";
import Reveal from "../animations/revealAnimation";

export default function ContactInfoSection() {
    return (
        <section className="contact-details">
            <div className="max-w-6xl mx-auto">

            
                <div className="mb-7">
                    <Reveal>
                            <p className="text-gray-600 leading-relaxed">
                            At <span className="font-medium text-black">GeloXpress</span>, 
                            your satisfaction matters to us.
                            Whether it’s about an order, a product inquiry, or a partnership opportunity,
                            we’re always happy to assist. Send us a message and let’s connect.
                            </p>
                    </Reveal>
                        
                </div>

                
                <div className="grid grid-cols-1 min-[425px]:grid-cols-2 gap-5">

                <Reveal delay={0.1}>
                    <div className=" flex min-w-0 flex-col items-start ">
                        <PhoneIcon className="w-8 h-8 text-orange-500 mb-4" />
                        <h3 className="font-semibold mb-2">Phone</h3>
                        <a className="text-orange-800 text-sm" href="tel:+639123456789">+63 912-345-6789</a>
                    </div>
                </Reveal>


                <Reveal delay={0.2}>
                    <div className="flex min-w-0 flex-col items-start">
                        <EnvelopeIcon className="w-8 h-8 text-orange-500 mb-4" />
                        <h3 className="font-semibold mb-2">Email</h3>
                        <a className="text-orange-800 text-sm wrap-anywhere" href="mailto:support@geloxpress.com">support@geloxpress.com</a>
                    </div>

                </Reveal>

                <Reveal  delay={0.3}>
                    <div className="flex min-w-0 flex-col items-start">
                        <ClockIcon className="w-8 h-8 text-orange-500 mb-4" />
                        <h3 className="font-semibold mb-2">Business Hours</h3>
                        <p className="text-gray-600 text-sm">Mon - Sat</p>
                        <p className="text-gray-600 text-sm">9:00 AM - 6:00 PM</p>
                    </div>
                </Reveal>

                <Reveal  delay={0.4}>
                    <div className="flex min-w-0 flex-col items-start">
                        <MapPinIcon className="w-8 h-8 text-orange-500 mb-4" />
                        <h3 className="font-semibold mb-2">Address</h3>
                        <p className="text-gray-600 text-sm">
                        Cavite, Philippines
                        </p>
                    </div>

                </Reveal>
                

                
                

                
                

                
                

                </div>
            </div>
        </section>
    );
}