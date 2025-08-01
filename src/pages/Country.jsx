import React, { useEffect, useState, useTransition } from 'react'
import { getCountryData } from '../api/postApi';
import Loader from '../components/UI/Loader';
import CountryCard from '../components/Layout/CountryCard';
import SearchFilter from '../components/UI/SearchFilter';
const Country = () => {
  const [isPending, startTransition] = useTransition();
  const[countryData, setCountryData] = useState([]);
  const [search,setSearch]=useState('');
  const [filter,setFilter]=useState("all");

  useEffect(()=>{
    startTransition(async()=>{
     const res= await getCountryData();
     setCountryData(res.data);
    })
  },[])
  if(isPending) return <Loader />
  const searchCountry=(country)=>{
    if(search){
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }
    else return country;
  }
const filterRegion=(country)=>{
  if(filter==='all') return country;
  else return country.region===filter;
}
  const filterCountries= countryData.filter((country)=>
    searchCountry(country) && filterRegion(country)
  )
  return (

    <section className='country-section'>
      <SearchFilter search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} countries={countryData} setCountries={setCountryData} />
      <ul className='grid grid-four-cols'>
        {
          filterCountries.map((country,idx)=>{
            return <CountryCard country={country} key={idx} />
          })
        }

      </ul>
    </section>
  )
}

export default Country
