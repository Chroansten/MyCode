function List(){

    const fruits = ["apple", "orange", "banana", "coconut", "pineapple"];

    fruits.sort();
    
    const ListItem = fruits.map(fruit => <li>{fruit}</li>);

    return(<ol>{ListItem}</ol>);
}

export default List