import {observable, action} from 'mobx';
import {createContext} from 'react';
import {authService} from '../services/http/auth.service';
import {eventManager} from '../services/event-manager';
import {User} from '../models/user';
import {Point} from '../models/point';
import {pointHttpService} from '../services/http/point.service';
import {userHttpService} from '../services/http/user.service';

class PointListScreenController{
  
  itemsPerPage = 5;
  page = 0;
  searchedKey = '';

  @observable currentUser: User = new User();
  @observable points: Point[] = [];
  @observable pointTypes: any = {};
  @observable pointBeingAddedToBag: Point = new Point();
  @observable pointBeingRemovedFromBag: Point = new Point();
  @observable pointBeingDeleted: Point = new Point();
  @observable searchStage: string = 'initial'; //'initial', 'searching', 'searched', 'loading_more', 'loaded_more'
  @observable hasMorePoints: boolean = false;
  //onSearch: (key: string) => void,
  //onLoadMore: () => void,
  //onPlaySound: () => void,
  //onAddPointToBag: () => void,
  //onRemovePointFromBag: () => void,
  //onEditPoint: () => void,
  //onDeletePoint: () => void,

  @action onScreenInit = async() => {
    this.pointTypes = await pointHttpService.getTypes();
    this.currentUser = await authService.findCurrentUser();
    console.log(this.currentUser);
  }

  @action search = async ({searchedKey}) => {
    try{
      this.searchStage = 'searching';
      this.points = await pointHttpService.search(searchedKey, this.itemsPerPage, 1); 
      this.searchedKey = searchedKey;
      this.page = 1;
      this.hasMorePoints = (this.points.length < this.itemsPerPage ? false : true);
      this.searchStage = 'searched'; 
    }catch(error){
      this.searchStage = 'initial';
      eventManager.emitGlobal('HANDLE_AJAX_ERROR',{error});
    }
  }

  @action loadMore = async () => {
    if(!this.hasMorePoints) return;

    this.searchStage = 'loading_more';
    const morePoints = await pointHttpService.search(this.searchedKey, this.itemsPerPage, this.page + 1);
    this.points = this.points.concat(morePoints);
    this.searchStage = 'loaded_more';
    this.page ++;
    this.hasMorePoints = (this.points.length < this.itemsPerPage ? false : true);
  }

  addPointToBag = async (point: Point) => {
    this.pointBeingAddedToBag = point;
    
    try{
      await userHttpService.addPointToBag(point.id);
      point.isInBag = true;
      eventManager.emitGlobal('OPEN_TOAST', {message: 'Đã thêm vào sổ từ'});
    }catch(error){
      eventManager.emitGlobal('HANDLE_AJAX_ERROR', error);
    }
    
    this.pointBeingAddedToBag = new Point();
  }

  removePointFromBag = async (point: Point) => {
    this.pointBeingRemovedFromBag = point;
  
    try{
      await userHttpService.removePointFromBag(point.id);
      point.isInBag = false;
      eventManager.emitGlobal('OPEN_TOAST', {message: 'Đã loại khỏi sổ từ'});
    }catch(error){
      eventManager.emitGlobal('HANDLE_AJAX_ERROR', error);
    }

    this.pointBeingRemovedFromBag = new Point();
  }

  deletePoint = async (point: Point) => {
    this.pointBeingDeleted = point;
    
    try{
      await pointHttpService.deletePoint(point.id);
      for( var i = 0; i < this.points.length; i++){ 
        if ( this.points[i].id === point.id) {
          this.points.splice(i, 1); 
        }
      }
    }catch(error){
      eventManager.emitGlobal('HANDLE_AJAX_ERROR', error);
    }

    this.pointBeingDeleted = new Point();
  }

  @action addNewPoint = () => {
    eventManager.emitGlobal('GO_TO', {path: '/add-point'})
  }

  @action editPoint = (point: Point) => {
    eventManager.emitGlobal('GO_TO', {path: '/edit-point/' + point.id})
  }

  /*
  const history = useHistory();
  const addNewPoint = () => {
    history.push('/add-point');
  }

  const playSound = (sound) => {
    soundPlayer.playSound(sound);
  }
  */
}

export const pointListScreenController = createContext(new PointListScreenController());  