import { Banner } from "@/components/banner/banner"

import bannerImg from "@/assets/image_banner.png"
import { Service } from "@/components/service-component/service"
import { Feedback } from "@/components/feedbacks/feedback"

export const Home = () => {
  return (
    <div>
        <Banner
          image={bannerImg}
        />
        <Service />
        <Feedback />
        <p>location</p>
    </div>
  )
}
