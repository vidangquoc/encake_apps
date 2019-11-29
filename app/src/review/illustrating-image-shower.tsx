import React from 'react'
import {AppButton} from '../common/tracked-button'
import Image from '../common/image'
import PropTypes from 'prop-types'
import domHelper from '../dom/dom-helper'
import {arrowRoundForward, arrowRoundBack} from 'ionicons/icons';
import {IonIcon} from '@ionic/react';

export default class IllustratingImageShower extends React.Component{
  
  constructor(props){
    super(props);
    this.currentIndex = 0;
    this.state = {};
    this.next = this.next.bind(this);
    this.previous = this.previous.bind(this);
  }

  componentDidMount(){
    this.applyChanges();
    domHelper.onWindowResize( ()=> this.onWindowResize(), 'illustrating-image-shower');
    this.preloadImages();
  }

  applyChanges(){
    this.currentImageUrl = this.specifyCurrentImageUrl();
    this.setState({
      currentIndex: this.currentIndex,
      currentImageUrl: this.currentImageUrl,
    })
  }

  componentWillUnmount(){
    domHelper.offWindowResize('illustrating-image-shower');
  }

  next() {
    this.currentIndex = this.currentIndex + 1;
    if (this.currentIndex > this.props.images.length - 1) {
      this.currentIndex = this.props.images.length - 1;
    }
    this.applyChanges();
  }

  previous(){
    this.currentIndex = this.currentIndex - 1;
    if (this.currentIndex < 0) {
      this.currentIndex = 0;
    }
    this.applyChanges();
  }

  specifyCurrentImageUrl(){
    this.imageUrlKey = this.specifyImageUrlKey();
    return this.props.images[this.currentIndex][this.imageUrlKey];
  }

  specifyImageUrlKey() {
    
    let docHeight = domHelper.document_height();
    let docWidth = domHelper.document_width();
    
    if (docHeight > 900 && docWidth > 550) {
      return 'bigUrl';
    } else if (docHeight > 750 && docWidth > 450) {
      return 'mediumUrl';
    } else {
      return 'smallUrl';
    }
  }

  preloadImages(){
    if (this.props.images.length > 0 ) {
      for(let image of this.props.images) {
        domHelper.loadImage(image[this.imageUrlKey]);
      }
    }
  }

  onWindowResize(){

    let imageUrlKey = this.imageUrlKey; 
    this.imageUrlKey = this.specifyImageUrlKey();

    if(imageUrlKey !== this.imageUrlKey){
      this.applyChanges();
      this.preloadImages();
    }
  }

  render(){

    return (
<div className='illustrating-images' >
  <div className="wrapper">
    <div className="inner-wrapper">
      <Image src={this.state.currentImageUrl} alt='' />
      <div className='button-container left'>
        <AppButton disabled={this.state.currentIndex === 0} onClick={this.previous} type="button" color='light'>
          <IonIcon icon={arrowRoundBack} />
        </AppButton>
      </div>
      <div className='button-container right'>
        <AppButton disabled={this.state.currentIndex === this.props.images.length - 1} onClick={this.next} type="button" className="button right" color='light'>
          <IonIcon icon={arrowRoundForward} />
        </AppButton>
      </div>
    </div>
  </div>
</div>
    );
  }
}

IllustratingImageShower.propTypes = {
  images: PropTypes.array.isRequired,
}