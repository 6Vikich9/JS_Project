document.addEventListener('DOMContentLoaded', () => //link on elements
{
    const inputField = document.querySelector('.inputF');
    const addButton = document.querySelector('#addB button');
    const textArea = document.querySelector('.inputS');
    const sortByNameBtn = document.querySelector('.sortBN');
    const sortByValueBtn = document.querySelector('.sortBV');
    const deleteBtn = document.querySelector('.delete');

    function check(str) //function to check input
    {
        const regex = /^\s*([A-Za-z0-9]+)\s*=\s*([A-Za-z0-9]+)\s*$/; //check input(allowed space in start, next
        // must be only letter or number, next allowed space, = , allowed space, again check and allowed space at the end)
        return regex.test(str);
    }

    function transformation() //transforms my textarea in array of objects
    {
        const lines = textArea.value.trim().split('\n').filter(line => line.trim() !== ''); //delete space
        // in start and end, splits into line, delete empty line
        return lines.map(line =>
        {
            const [name, value] = line.split('=').map(s => s.trim()); //splits each lines by =,
            // delete space
            return { name, value }; // return object
        });
    }

    function update(pairs) //update textarea
    {
        textArea.value = pairs.map(p => `${p.name}=${p.value}`).join('\n'); //return object in text
    }

    addButton.addEventListener('click', e => //click button Add
    {
        e.preventDefault();
        const newPair = inputField.value.trim(); //delete all space

        if (!check(newPair))
        {
            alert('Enter right format: Name=Value'); //msg for user, if format not right
            return;
        }

        const pairs = transformation();
        const [name, value] = newPair.split('=').map(s => s.trim()); //again splits each lines by =,
        // delete space

        pairs.push({ name, value }); //add new pair at the end list
        update(pairs); //update textarea
        inputField.value = ''; //clear input
    });

    sortByNameBtn.addEventListener('click', e => //click button Sort by Name
    {
        e.preventDefault();
        const pairs = transformation();
        pairs.sort((a, b) => a.name.localeCompare(b.name)); //sort by alphabet
        update(pairs); //update textarea
    });

    sortByValueBtn.addEventListener('click', e => //click button Sort by Value
    {
        e.preventDefault();
        const pairs = transformation();
        pairs.sort((a, b) => a.value.localeCompare(b.value)); //sort by alphabet
        update(pairs); //update textarea
    });

    deleteBtn.addEventListener('click', e => //click button Delete
    {
        e.preventDefault();
        const start = textArea.selectionStart; //position cursor start
        const end = textArea.selectionEnd; //position cursor end
        if (start === end)
        {
            alert('Highlighted the line or lines'); //check, if nothing highlighted, msg for user
            return;
        }

        const text = textArea.value;
        const before = text.substring(0, start); //take part before highlighted
        const after = text.substring(end); //take part after highlighted
        textArea.value = (before + after).trim(); //delete all highlighted(join)
    });
});