// TODO: Implement FriendsEditor

import React, { ChangeEvent } from "react";
import { Component } from "react";

type FriendsProps = {
    user: string,
    initialFriends: Set<string>,
    doFriendsChange: (friends: Set<string>, user: string) => void
}

type FriendsState = {
    friends: Set<string>;
}

export class FriendsEditor extends Component<FriendsProps, FriendsState> {
    constructor(props: FriendsProps) {
        super(props);

        this.state = {friends: this.props.initialFriends};
    }

    render = (): JSX.Element => {
        return this.renderFriends();
    }

    renderFriends = (): JSX.Element => {
        return <div>
            <p>Check the users who are your friends: </p> <br/>
            <input type="checkbox" checked={this.state.friends?.has("Kevin")} onChange={this.doFriendsChange} id="1" value="Kevin" />
            <label htmlFor="1"> Kevin</label><br/>
            <input type="checkbox" checked={this.state.friends?.has("James")} onChange={this.doFriendsChange} id="2" value="James" />
            <label htmlFor="2"> James</label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Adam")} onChange={this.doFriendsChange} id="3" value="Adam" />
            <label htmlFor="3">Adam </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Alex")} onChange={this.doFriendsChange} id="4" value="Alex" />
            <label htmlFor="4"> Alex</label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Ali")} onChange={this.doFriendsChange} id="5" value="Ali" />
            <label htmlFor="5"> Ali</label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Antonio")} onChange={this.doFriendsChange} id="6" value="Antonio" />
            <label htmlFor="6">Antonio </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Edison")} onChange={this.doFriendsChange} id="7" value="Edison" />
            <label htmlFor="7">Edison </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Jaela")} onChange={this.doFriendsChange} id="8" value="Jaela" />
            <label htmlFor="8">Jaela </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Katherine")} onChange={this.doFriendsChange} id="9" value="Katherine" />
            <label htmlFor="9">Katherine </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Jonathan")} onChange={this.doFriendsChange} id="10" value="Jonathan" />
            <label htmlFor="10"> Jonathan</label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Omar")} onChange={this.doFriendsChange} id="11" value="Omar" />
            <label htmlFor="11"> Omar</label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Noah")} onChange={this.doFriendsChange} id="12" value="Noah" />
            <label htmlFor="12">Noah </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Mayee")} onChange={this.doFriendsChange} id="13" value="Mayee" />
            <label htmlFor="13">Mayee </label><br/>
            <input type="checkbox" checked={this.state.friends?.has("Anmol")} onChange={this.doFriendsChange} id="14" value="Anmol" />
            <label htmlFor="14">Anmol </label><br/>

            <p> Those users will see some information about your schedule</p>
        </div>;
    }
    
    

    doFriendsChange = (evt: ChangeEvent<HTMLInputElement>): void => {
        if (evt.target.checked) {
            const newFriends: Set<string> = new Set<string>(this.state.friends);
            newFriends.add(evt.target.value);
            this.setState({friends: newFriends});
            this.props.doFriendsChange(newFriends, this.props.user);
            
        } else {
            const newFriends: Set<string> = new Set<string>(this.state.friends);
            newFriends.delete(evt.target.value);
            this.setState({friends: newFriends});
            this.props.doFriendsChange(newFriends, this.props.user);
        }

            
        
    }
}