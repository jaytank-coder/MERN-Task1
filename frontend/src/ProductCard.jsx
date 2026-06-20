function ProductCard({name, price}) {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p>Price: ${price}</p>
            <hr />
        </div>
    );
}

export default ProductCard;