import { BadgeIndianRupee, Headset, MoveRight, SportShoe, SquareMousePointer, Truck } from "lucide-react";

const benefits = [
  {
    title: "Exclusive Bulk Pricing",
    desc: "Save more on large quantity orders.",
    icon: <BadgeIndianRupee className="mx-auto" size={50} />
  },
  {
    title: "Dedicated Support",
    desc: "Our team helps manage your order.",
    icon: <Headset className="mx-auto" size={50} />
  },
  {
    title: "Fast Delivery",
    desc: "Reliable shipping across India.",
    icon: <Truck className="mx-auto" size={50} />
  },
  {
    title: "Flexible Size Mix",
    desc: "Multiple sizes in one order.",
    icon: <SportShoe className="mx-auto" size={50}/>
  },
];


export default function Benefits() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-black">
          Why Order In Bulk?
        </h2>

        {/* <div className="grid md:grid-cols-11 gap-6 mt-12 ">
          {benefits.map((item, i) => (
            < >
              <div key={item.title} className="border rounded-2xl p-6 hover:shadow-xl transition col-span-3 bg-orange-100">
                
                  <SquareMousePointer size={50} />


                <h3 className="font-bold text-xl">{item.title}</h3>

                <p className="text-gray-600 mt-2">{item.desc}</p>
              </div>

              {i !== benefits.length - 1 && (
                <div className="hidden md:flex items-center justify-center col-span-1">
                  <MoveRight size={50} />
                </div>
              )}
            </>
          ))}
        </div> */}


        <div className="grid md:grid-cols-4 gap-6 mt-12 ">
          {benefits.map((item, i) => (
            <div
              key={item.title}
              className="border rounded-2xl p-6 hover:shadow-xl transition text-center bg-gray-100 "
            >
              {item.icon}


              <h3 className="font-bold text-xl">{item.title}</h3>

              <p className="text-gray-600 mt-2">{item.desc}</p>
            </div>


          ))}
        </div>
      </div>
    </section>
  );
}