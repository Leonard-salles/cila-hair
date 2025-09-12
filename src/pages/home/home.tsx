import { Banner } from "@/components/banner/banner"

import bannerImg from "@/assets/image_banner.png"
import { Service } from "@/components/service-component/service"

export const Home = () => {
  return (
    <div>
        <Banner
          image={bannerImg}
        />
        <Service />
        <p>feedbakcs</p>
        <p>location</p>
    </div>
  )
}
