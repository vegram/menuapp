const MenuItem = ({items}) => {
return(
       <div> 
          <span>${items.itemPrice}</span>
          <h2>{items.itemName}</h2>
          <p>{items.itemDescription}</p>
          <button>Add to Cart</button>
       </div>
);
}

export default MenuItem;