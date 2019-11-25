import React from 'react'
import { Link } from 'react-router-dom'
import {withRouter} from 'react-router-dom';

const NavbarLinkWithRouter = withRouter(props => <NavbarLink {...props}/>);

class NavbarLink extends React.Component{
  render() {

    var isActive = this.props.location.pathname === this.props.to ? true : false;
    var className = isActive ? 'active' : '';
    const {trackedAction, match, location, history, staticContext, ...rest} = this.props;

    return(
      <li className={className} >
        <Link {...rest}>
            {this.props.children}
        </Link>
      </li>
    );
  }
}

export default NavbarLinkWithRouter;