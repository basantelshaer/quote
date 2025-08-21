var quote =document.getElementById('quote');
var author= document.getElementById('author');

var quotes=[
{quote:'Be yourself;everyone else is already taken.',
author:'― Oscar Wilde'
},
{quote:'So many books, so little time.',
author:'― Frank Zappa'
},
{quote:'You only live once, but if you do it right, once is enough.',
author:'― Mae West'
},
{quote:'Be the change that you wish to see in the world.',
author:'― Mahatma Gandhi'
},
]
var trans=[];
function AutoTrans()
{
     trans=[...quotes];

}
function NewQuote(){
     if (trans.length===0) {
     AutoTrans()
     }
    var i= Math.floor(Math.random()*trans.length);
    quote.textContent=trans[i].quote;
    author.textContent=trans[i].author;
    trans.splice(i,1);
}