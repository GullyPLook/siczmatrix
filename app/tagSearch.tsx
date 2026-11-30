'use client'
import { use } from "react"
import Fuse from "fuse.js";;

export default function TagSearch(props: any) {

  const records: any = use(props.tagPromise)

  const fuse = new Fuse( records, {
      keys: [
        "tag",
        "type"
      ],
      threshold: 0.3
    });
    
    const results = fuse.search(props.tagQuery, { limit: 30 });
    const searchResults: any = results.map(result => result.item);

    return (
       <>
        <ul>
          {searchResults.map((result: { tag_id: number; tag: any, type_id: number; type: any; }) => {
            if (result.type_id === 66 || result.type_id === 67) {
            return (
                <span key={(result.tag_id)} className="splitTagWrapper">
                          <button className="specialLeft"
                              onClick={(event) => props.handleFourTag(event, result.type_id)}><strong><i>{`${result.type}`}</i></strong></button>
                          <button className="specialRight"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                        </span>
            )} else if (result.type_id === 1 || result.type_id === 4 || result.type_id === 6) {
               return (
                         <button key={(result.tag_id)} className="specialTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                    
            )} else if (result.type_id === 12) {
                return (
                <span key={(result.tag_id)} className="splitTagWrapper">
                          <button className="crossoverLeft"
                              onClick={(event) => props.handleFourTag(event, result.type_id)}><strong><i>{`${result.type}`}</i></strong></button>
                          <button className="crossoverRight"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                        </span>
                        
            )} else if (result.type_id === 5 || result.type_id === 11) {
                return (
                          <button key={(result.tag_id)} className="crossoverTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>   
            
        )} else if (result.type_id === 3) {
                return (
                          <button key={(result.tag_id)} className="genreTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>

             )} else if (result.type_id === 91) {
                return (
                          <button key={(result.tag_id)} className="performanceTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                  
            )} else if (result.type_id === 7) {
                return (
                          <button key={(result.tag_id)} className="songFormTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
            
            )} else if (result.type_id === 8) {
                return (
                          <button key={(result.tag_id)} className="subjectTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                       
            )} else if (result.type_id === 9) {
                return (
                          <button key={(result.tag_id)} className="approachTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                        
            )} else if (result.type_id === 10) {
                return (
                          <button key={(result.tag_id)} className="dynamicTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>

            )} else if (result.type_id === 2) {
                return (
                          <button key={(result.tag_id)} className="releaseTags"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                    
            )} else {
                return (
                <span key={(result.tag_id)} className="splitTagWrapper">
                          <button className="releaseLeft"
                              onClick={(event) => props.handleFourTag(event, result.type_id)}><strong><i>{`${result.type}`}</i></strong></button>
                          <button className="releaseRight"
                              onClick={(event) => props.handleTag(event, result.tag_id)}><strong><i>{`${result.tag}`}</i></strong>
                          </button>
                        </span>
              )}
          }
          )}
        </ul>
       </>
    )
}