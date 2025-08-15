import Icon1 from "../assets/ourservice-icon1.svg";
import Icon2 from "../assets/ourservice-icon2.svg";
import Icon3 from "../assets/ourservice-icon3.svg";
import Icon4 from "../assets/ourservice-icon4.svg";

import OurPacketIcon from "../assets/ourpacket-icon.svg";

const ourServiceItems = [
  {
    id: 1,
    icon: Icon1,
    title: "Materi Update",
    description:
      "Tincidunt pretium amet ut vestibulum commodo in nulla lacus, convallis. Molestie nulla venenatis facilisi at.",
  },
  {
    id: 2,
    icon: Icon2,
    title: "Akses Selamanya",
    description:
      "Tincidunt pretium amet ut vestibulum commodo in nulla lacus, convallis. Molestie nulla venenatis facilisi at.",
  },
  {
    id: 3,
    icon: Icon3,
    title: "Sertifikat Competen",
    description:
      "Tincidunt pretium amet ut vestibulum commodo in nulla lacus, convallis. Molestie nulla venenatis facilisi at.",
  },
  {
    id: 4,
    icon: Icon4,
    title: "Pengajar berpengalaman",
    description:
      "Tincidunt pretium amet ut vestibulum commodo in nulla lacus, convallis. Molestie nulla venenatis facilisi at.",
  },
];

const ourPacketItems = [
  {
    id: 1,
    title: "Paket 1",
    items: [
      { icon: OurPacketIcon, description: "Vitae sagittis" },
      { icon: OurPacketIcon, description: "Quis ipsum gravida in" },
      {
        icon: OurPacketIcon,
        description: "Nibh mauris erat tristique sagittis nunc",
      },
      { icon: OurPacketIcon, description: "Tellus nunc fermentum eget eu" },
      { icon: OurPacketIcon, description: "Porttitor egestas lobortis elit" },
      { icon: OurPacketIcon, description: "Consequat sed id ornare odio" },
    ],
  },
  {
    id: 2,
    title: "Paket 2",
    items: [
      { icon: OurPacketIcon, description: "Vitae sagittis" },
      { icon: OurPacketIcon, description: "Quis ipsum gravida in" },
      {
        icon: OurPacketIcon,
        description: "Nibh mauris erat tristique sagittis nunc",
      },
      { icon: OurPacketIcon, description: "Tellus nunc fermentum eget eu" },
      { icon: OurPacketIcon, description: "Porttitor egestas lobortis elit" },
      { icon: OurPacketIcon, description: "Consequat sed id ornare odio" },
      { icon: OurPacketIcon, description: "Consequat sed id ornare odio" },
      { icon: OurPacketIcon, description: "Consequat sed id ornare odio" },
    ],
  },
  {
    id: 3,
    title: "Paket 3",
    items: [
      { icon: OurPacketIcon, description: "Vitae sagittis" },
      { icon: OurPacketIcon, description: "Quis ipsum gravida in" },
      {
        icon: OurPacketIcon,
        description: "Nibh mauris erat tristique sagittis nunc",
      },
      { icon: OurPacketIcon, description: "Tellus nunc fermentum eget eu" },
      { icon: OurPacketIcon, description: "Porttitor egestas lobortis elit" },
      { icon: OurPacketIcon, description: "Consequat sed id ornare odio" },
    ],
  },
];

export { ourServiceItems, ourPacketItems };
