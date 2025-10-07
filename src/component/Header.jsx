import react from 'react';


export const Header = (props) => {
    const {value, onSearch, textChange} = props;
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch();
    };

    return (
        <div>
            <h1>My Mini Reddit</h1>
            <form action="" onSubmit={handleSubmit}>
                <label htmlFor="searchText"> Type search here :</label>
                <input type="text" id='searchText' value={value} onChange={textChange}/>
                <button type='submit' >Search</button>

            </form>
           
        </div>
    )
}