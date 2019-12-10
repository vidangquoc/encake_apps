import {apiService} from './api.service';
import {Point} from '../../models/point';

class PointHttpService {

  pointTypes: any;

  search(key: string, numberOfItems: number, page: number): Promise<Point[]> {

    key = key.trim();

    return new Promise((resolve, reject) => {

      apiService.get("points", {
        params: {
          search_in: 'all',
          content: key,
          number_of_items: numberOfItems,
          page: page
        }
      }).then(function (response: any) {

        const jsonPoints = response.data || [];
        
        const returnedPoints: Point[] = jsonPoints.map((jsonPoint) => {
          return Point.fromApiJson(jsonPoint)
        });

        resolve(returnedPoints);

      }).catch(error => {
        reject(error);
      });
    });

  }

  searchIncludingVariations(searchedKey: string): Promise<Point[]> {

    return new Promise((resolve, reject) => {

      apiService.get("points/search_including_variations", {
        params: {
          key: searchedKey
        }
      }).then(function (response: any) {

        const jsonPoints = response.data || [];

        const returnedPoints: Point[] = jsonPoints.map((jsonPoint) => {
          return Point.fromApiJson(jsonPoint)
        });

        resolve(returnedPoints);

      }).catch(error => {
        reject(error);
      });
    });

  }

  getPoint = async (pointId: number): Promise<Point> => {
    const response: any = await apiService.get("points/" + pointId + "/edit");
    return Point.fromApiJson(response.data);
  }

  createPoint = async (point): Promise<string> => {
    try{
      const response: any = await apiService.post('points', {
        point: this._postedDataFromFormData(point)
      });
      return response.data.message;
    }catch(error){
      if (error.status === 422) {
        error.errorMessages = this._errorMessagesFromResponse(error.data);
      }
      throw error;
    }
  }

  updatePoint = async (pointId: number, point: Point): Promise<string> => {
    try{
      const response: any = await apiService.put('points/' + pointId, {
        point: this._postedDataFromFormData(point)
      });
      return response.data.message;
    }catch(error){
      if (error.status === 422) {
        error.errorMessages = this._errorMessagesFromResponse(error.data);
      }
      throw error;
    }
  }

  deletePoint(pointId): Promise<any> {

    return new Promise((resolve, reject) => {

      apiService.delete('points/' + pointId).then(function () {
        resolve();
      }).catch(error => {
        reject(error);
      });

    });
  }

  getTypes = async (): Promise<any> => {
    if(!this.pointTypes){
      this.pointTypes = ((await apiService.get('points/types')) as any).data;
    }
    return this.pointTypes;
  }

  _postedDataFromFormData(point){
    return {
      content: point.content || '',
      split_content: point.splitContent || '',
      point_type: point.pointType || '',
      pronunciation: point.pronunciation || '',
      meaning_in_english: point.meaningInEnglish || '',
      meaning: point.meaning || '',
      main_example_attributes: {
        content: point.mainExample ? point.mainExample.content || '' : '',
        meaning: point.mainExample ? point.mainExample.meaning || '' : '',
      }
    }
  }

  _errorMessagesFromResponse(responseMessages){

    return {
      content: responseMessages.content ? responseMessages.content[0] : null,
      meaning: responseMessages.meaning ? responseMessages.meaning[0] : null,
      pointType: responseMessages.point_type ? responseMessages.point_type[0] : null,
      'mainExample.content': responseMessages['main_example.content'] ? responseMessages['main_example.content'][0] : null,
      'mainExample.meaning': responseMessages['main_example.meaning'] ? responseMessages['main_example.meaning'][0] : null, 
    };
  }

}

export const pointHttpService = new PointHttpService();