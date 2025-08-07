import FavAnime from './FavAnime.jsx'
import Animedata from './Animedata.js'
import Headers from '/src/components/Headers.jsx'

export default function Animemain(){
    const FavElements = Animedata.map((favAnime) => {
            return (
                  <FavAnime 
                      key={favAnime.id}
                      img={favAnime.img.src}
                      alt={favAnime.img.alt}
                      title={favAnime.title}
                      type={favAnime.type}
                      desc={favAnime.desc}
                      src_link={favAnime.src_link}
                      src_name={favAnime.src_name}
                  />
                  
              )            
          });
          return(
            <>
            <Headers/>
            {FavElements}
            console.log(FavElements)
            </>
          )
}