let emojis = ["😀","😎","😍","🥳","😂","😇","😜","🤩"];
let cards = emojis.concat(emojis);
let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;
let matched = 0;
cards.sort(function(){
    return Math.random() - 0.5;
});
createBoard();
function createBoard()
{
    let board = document.getElementById("gameBoard");
    board.innerHTML = "";
    for(let i=0;i<cards.length;i++)
    {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = "?";
        card.setAttribute("data-value",cards[i]);
        card.onclick = function(){
            flipCard(card);
        };
        board.appendChild(card);
    }
    document.getElementById("moves").innerHTML = moves;
}
function flipCard(card)
{
    if(lock)
    return;
    if(card.innerHTML!="?")
    return;
    card.innerHTML = card.getAttribute("data-value");
    card.classList.add("open");
    if(firstCard==null)
    {
        firstCard = card;
    }
    else
    {
        secondCard = card;
        lock = true;
        moves++;
        document.getElementById("moves").innerHTML = moves;
        if(firstCard.getAttribute("data-value")==secondCard.getAttribute("data-value"))
        {
            matched++;
            firstCard = null;
            secondCard = null;
            lock = false;
            if(matched==8)
            {
                document.getElementById("result").innerHTML="🎉 You Win!";
                alert("Congratulations! You Won.");
            }
        }
        else
        {
            setTimeout(function(){
                firstCard.innerHTML="?";
                secondCard.innerHTML="?";
                firstCard.classList.remove("open");
                secondCard.classList.remove("open");
                firstCard=null;
                secondCard=null;
                lock=false;
            },700);
        }
    }
}
function restartGame()
{
    cards.sort(function(){
        return Math.random()-0.5;
    });
    firstCard = null;
    secondCard = null;
    lock = false;
    moves = 0;
    matched = 0;
    document.getElementById("result").innerHTML="";
    createBoard();
}
function restartGame()
{
    location.reload();
}