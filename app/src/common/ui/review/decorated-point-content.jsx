import {Parser as HtmlToReactParser} from 'html-to-react'
import PropTypes from 'prop-types'

export default function DecoratedPointContent(props){

  const pointContent = props.pointContent || '';

  let html = "<span className='point-decorator'>";

  if (pointContent.indexOf(' ') === -1) {
    
    let groups = pointContent.split('..');
    let j = 0;
    
    for (let k = 0; k < groups.length; k++) {
      
      let group = groups[k];
      let group_class = j % 2 === 0 ? 'point-part-group' : 'point-part-group-alternative';
      
      html += "<span className='" + group_class + "'>";
      
      let splits = group.split('.');
      let i = 0;
      
      for (let l = 0; l < splits.length; l++) {
        let split = splits[l];
        let part_class = i % 2 === 0 ? 'point-part' : 'point-part-alternative';
        html += "<span className='" + part_class + "'>" + split + "</span>";
        i += 1;
      }

      html += "</span>";
      j += 1;
    }

  }else{
    html += "<span className='point-part-group'><span className='point-part'>" + pointContent + "</span></span>";
  }

  html += "</span>";

  return (new HtmlToReactParser()).parse(html);
}  

DecoratedPointContent.propTypes = {
  pointContent: PropTypes.string.isRequired
}

export{DecoratedPointContent}