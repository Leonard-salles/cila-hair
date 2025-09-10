import { Button } from "../ui/button"

type BannerProps = {
    title: string,
    subTitle: string,
    link: string,
    image?: any
}

export const Banner = ( { title, subTitle, link, image }: BannerProps ) => {
  return (
    <div>
        {image && <img src={image} alt="banner" className="w-full absolute bottom-0 right-23"  />}
        <h1>{title}</h1>
        <h3>{subTitle}</h3>
        <Button>
            <a href={link}>Agendar</a>
        </Button>
    </div>
  )
}
