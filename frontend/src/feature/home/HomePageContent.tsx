function HomePageContent() {
    return (
        <main>
            <section className="hero" aria-labelledby="home-title">
                <h1 id="home-title" className="hero-title" aria-label="всегда под рукой">
                    <span>всегда</span>
                    <span className="hero-title-outline" aria-hidden="true">
            всегда под рукой
          </span>
                    <span>под рукой</span>
                </h1>
                <p>рецепты, которые находят вас сами</p>
            </section>

            <section className="about" id="project" aria-label="О проекте">
                <p>
                    Устали листать десятки рецептов в поисках нужного? Здесь всё устроено иначе. Введите начало
                    названия блюда в каталоге, и вы увидите все рецепты, которые подходят. А встроенный фильтр поможет
                    мгновенно подобрать рецепт из того, что уже есть у вас на кухне. Готовьте с удовольствием — без
                    лишнего поиска!
                </p>
            </section>
        </main>
    )
}

export default HomePageContent
