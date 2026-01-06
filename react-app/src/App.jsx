import Card from './components/Card'


const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45 / hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5rIxFRNX2QZlnQidGjE75yAg9jR4Jhy3Jgw&s",
    companyName: "Apple",
    datePosted: "7 days ago",
    post: "Backend Devloper",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65 / hr",
    location: "Mumbai, India"
  },
  {
    brandLogo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFkkQhwA-14yQus_rij6VonTP5UT7IrorBkg&s",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Machine Learning",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40 / hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    companyName: "Netflix",
    datePosted: "3 days ago",
    post: "IOS Devloper",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70 / hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPmZ3_iTMphNtx4ry_MTT-ElUl1SCjO-jZCg&s",
    companyName: "Meta (Facebook)",
    datePosted: "8 days ago",
    post: "Data Science",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55 / hr",
    location: "Mumbai, India"
  }
];



  return (
    <div className='parent'>
     {jobOpenings.map(function(elem, idx) {
      return <div key={idx}> 
      <Card  company={elem.companyName} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} brandLogo={elem.brandLogo} datePosted={elem.datePosted} />
      </div>
    })}
  </div> 
  )
}

      

export default App



