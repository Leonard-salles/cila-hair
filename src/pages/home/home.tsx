import { Banner } from "@/components/banner/banner"

import bannerImg from "@/assets/image_banner.png"

export const Home = () => {
  return (
    <div>
        <Banner
          image={bannerImg}
        />
        <p>services</p>
        <p>feedbakcs</p>
        <p>location</p>
        footer
    </div>
  )
}
