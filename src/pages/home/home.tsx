import bannerImg from "@/assets/image_banner.png"

import { Banner } from "@/components/banner/banner"
import { Service } from "@/components/service-component/service"
import { Feedback } from "@/components/feedbacks/feedback"
import { Location } from "@/components/location/location"

export const Home = () => {
  return (
    <div>
        <Banner
          image={bannerImg}
        />
        <Service />
        <Feedback />
        <Location />
    </div>
  )
}
