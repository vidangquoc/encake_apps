import apiService from './api.service';
import {
  Point
} from '../../';

class PointHttpService {

  search(key, numberOfItems, page) {

    key = key.trim();

    return new Promise((resolve, reject) => {

      apiService.get("points", {
        params: {
          search_in: 'all',
          content: key,
          number_of_items: numberOfItems,
          page: page
        }
      }).then(function (response) {

        let returnedPoints = response.data.map((json_point) => {
          return Point.fromApiJson(json_point)
        });

        resolve(returnedPoints);

      }).catch(error => {
        reject(error);
      });
    });

  }

  searchIncludingVariations(searchedKey) {

    return new Promise((resolve, reject) => {

      apiService.get("points/search_including_variations", {
        params: {
          key: searchedKey
        }
      }).then(function (response) {

        let returnedPoints = response.data.map((json_point) => {
          return Point.fromApiJson(json_point)
        });

        resolve(returnedPoints);

      }).catch(error => {
        reject(error);
      });
    });

  }

  getPoint(pointId) {

    return new Promise((resolve, reject) => {

      apiService.get("points/" + pointId + "/edit").then((response) => {

        resolve(Point.fromApiJson(response.data));

      }).catch(error => {
        reject(error);
      });
    });
  }

  createPoint(point) {

    let postedPoint = this._postedDataFromFormData(point);

    return new Promise((resolve, reject) => {

      apiService.post('points', {
        point: postedPoint
      }).then(function (response) {
        resolve(response.data.message);
      }).catch(error => {

        if (error.status === 422) {
          error.errorMessages = this._errorMessagesFromResponse(error.data);
        }

        reject(error);
      });
    });
  }

  updatePoint(pointId, point) {

    let postedPoint = this._postedDataFromFormData(point);

    return new Promise((resolve, reject) => {

      apiService.put('points/' + pointId, {
        point: postedPoint
      }).then(function (response) {
        resolve(response.data.message);
      }).catch(error => {

        if (error.status === 422) {
          error.errorMessages = this._errorMessagesFromResponse(error.data);
        }

        reject(error);
      });

    });

  }

  deletePoint(pointId) {

    return new Promise((resolve, reject) => {

      apiService.delete('points/' + pointId).then(function (response) {
        resolve(response);
      }).catch(error => {
        reject(error);
      });

    });

  }

  getTypes() {
    return new Promise((resolve, reject) => {
      apiService.get('points/types').then((response) => {
        resolve(response.data);
      });
    });
  }

  _postedDataFromFormData(point) {

    let postedPoint = {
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

    return postedPoint;
  }

  _errorMessagesFromResponse(responseMessages) {

    let errorMessages = {
      content: responseMessages.content ? responseMessages.content[0] : null,
      meaning: responseMessages.meaning ? responseMessages.meaning[0] : null,
      pointType: responseMessages.point_type ? responseMessages.point_type[0] : null,
      mainExampleContent: responseMessages['main_example.content'] ? responseMessages['main_example.content'][0] : null,
      mainExampleMeaning: responseMessages['main_example.meaning'] ? responseMessages['main_example.meaning'][0] : null,
    };

    return errorMessages;
  }

}

const pointHttpService = new PointHttpService();
export default pointHttpService;