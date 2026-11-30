import styles from './style.module.css'

export const Char = ({ character }) => {
    return (
        <div className={styles.card}>
            <img
                className={styles.image}
                src={character.image}
                alt={character.name}
            />

            <div className={styles.info}>
                <h2>{character.name}</h2>

                <p>Статус: {character.status}</p>
                <p>Вид: {character.species}</p>
                <p>Пол: {character.gender}</p>
                <p>Место происхождения: {character.origin.name}</p>
            </div>
        </div>
    )
}