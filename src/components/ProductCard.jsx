/*
export default function ProductCard(props){
  console.log(props);
  return(
    <div>
      <h3>{props.title}</h3>
      <p>{props.price}</p>
    </div>
  )
}*/
import styles from "./ProductCard.module.css";
export default function ProductCard({title, price}){

  return(
    <div className={styles.card}>
      <p>{title}: {price}</p>
    </div>
  )
}


