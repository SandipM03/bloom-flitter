import  {BloomFilter} from 'bloom-filters'
import { INDEXED_TERMS, TEST_QUERIES, SHARD_CONFIG } from '@/constant/data'
import { ShardConfig } from '@/constant/data'
import './App.css'


function App() {
  
  const bloom = new BloomFilter(10000, 4)
  // Indexing terms
  INDEXED_TERMS.forEach(term => bloom.add(term))
  bloom.add('example') // Adding an example term

  // Testing queries
  TEST_QUERIES.forEach(query => {
    const result = bloom.has(query)
    console.log(`Query: "${query}" - ${result ? 'Possibly in index' : 'Definitely not in index'}`)
  })

  return (
    
    <>
    <h1>Search Engine</h1>

    
    </>
  )
}

export default App
