import React from 'react';
import { storiesOf } from '@storybook/react';

import eventManager from '../../common/event-manager';

storiesOf('Common', module)
.add('Event Manager', () => <EventManagerTest/>)
;

class EventManagerTest extends React.Component {

  constructor(props){
    super(props);
    this.emitterName = React.createRef();
    this.listenerName = React.createRef();
    this.eventName = React.createRef();
    this.state = {events: {}}
  }

  render(){    

    return (
      <div style={{padding: '2em'}}>
        <input ref={this.emitterName} placeholder="Emitter Name" defaultValue="emitter"  style={{width:'7em'}} />
        <input ref={this.listenerName} placeholder="Listener Name" defaultValue="listener" style={{width:'7em'}} />
        <input ref={this.eventName} placeholder="Event Name" defaultValue="event" style={{width:'7em'}} />
        <br/>
        <button onClick={()=> this.registerEmitter() }>
          Register Emitter
        </button>
        <br/>
        <button onClick={()=> this.registerListener() }>
          Register Listener
        </button>
        <br/>
        <button onClick={()=> this.bindEvent() }>
          Bind Event
        </button>
        <br/>
        <button onClick={()=> this.emitEvent()}>
          Emit Event
        </button>
        <br/>
        <button onClick={()=> this.unbindEvent()}>
          Unbind Events
        </button>
        <br/>
        <button onClick={()=> this.bindGlobalEvent() }>
          Bind Global Event
        </button>
        <br/>
        <button onClick={()=> this.emitGlobalEvent()}>
          Emit Global Event
        </button>
        <br/>
        <button onClick={()=> this.unbindGlobalEvent()}>
          Unbind Global Events
        </button>
        <br/>
        <button onClick={()=> this.clearAll()}>
          Clear All
        </button>
        <br/>
        {JSON.stringify(this.state.events)}
      </div>
    );
  }

  registerListener(){
    eventManager.registerListener(this.listenerName.current.value);
  }

  registerEmitter(){
    eventManager.registerEmitter(this.emitterName.current.value);
  }

  bindEvent(){
    var listenerName = this.listenerName.current.value;
    var emitterName = this.emitterName.current.value;
    var eventName = this.eventName.current.value;
    eventManager.bind(emitterName, eventName).by(listenerName).with((data) => {
      this.sayHello(data);
    });
    this.updateEvents();
  }

  emitEvent(){
    var emitterName = this.emitterName.current.value;
    var eventName = this.eventName.current.value;
    eventManager.emit(emitterName, eventName, {rand: Math.random()});
  }

  unbindEvent(){
    var listenerName = this.listenerName.current.value;
    var emitterName = this.emitterName.current.value;
    var eventName = this.eventName.current.value;
    
    eventManager.unbind(emitterName, eventName).by(listenerName);
    this.updateEvents();
  }

  bindGlobalEvent(){
    var eventName = this.eventName.current.value;
    eventManager.bindGlobal(eventName, (data) => {
      this.sayHello(data);
    });
    this.updateEvents();
  }

  emitGlobalEvent(){
    var eventName = this.eventName.current.value;
    eventManager.emitGlobal(eventName, {rand: Math.random()});
  }

  unbindGlobalEvent(){
    var eventName = this.eventName.current.value;
    eventManager.unbindGlobal(eventName);
    this.updateEvents();
  }

  updateEvents(){
    var events = {};
    var dirtyEvents = eventManager.events();
    Object.keys(dirtyEvents).forEach( (eventKey) => {
      if(dirtyEvents[eventKey].length > 0){
        events[eventKey] = dirtyEvents[eventKey].length;
      }
    })
    this.setState({events: events});
  }

  clearAll(){
    eventManager.clearAll();
    this.updateEvents();
  }

  sayHello(data){
    console.log("Got ", data);
  }

}