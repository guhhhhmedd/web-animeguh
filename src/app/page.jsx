import AnimeList from "@/app/components/AnimeList";
import Header from "@/app/components/AnimeList/Header";
import { getAnimeResponse } from "./libs/apiLibs";


const page = async () => {
  // const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/top/anime?limit=10`);
  // const topAnime = await response.json();

  const topAnime = await getAnimeResponse("top/anime", "limit=10")


  return (
    <>
      <section>
      <Header classname="px-6" title="Paling Populer" linkTitle="lihat semua" linkHref="/populer"/>
      <AnimeList api={topAnime}/>
      </section>
    </>
  );
};

export default page;
