export default function FavAnime(props){
    console.log(props)
    return(
        <main>
        <div className="div-container">
            <article className="FavAnime-article">
                <div className="FavAnime-container">
                    <img className="FavAnime-img"src={props.img} alt={props.alt}/>
                </div>
                <div className="FavAnime-div">
                    <h1 className="FavAnime-title-h1">{props.title} </h1>
                    <h4 className="FavAnime-Type-Manga-h4">{props.type}</h4>
                    <p className="FavAnime-desc-p"> {props.desc} <a href={props.src_link} >{props.src_name}</a></p>
                </div>
            </article>
        </div>
        </main>
    )
}