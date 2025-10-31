import { LightningElement, track } from 'lwc';

export default class LWC1 extends LightningElement {
    firstMessage = 'Hey this is one way data binding - Data flow from JS to HTML';
    @track Name = 'Apex';
    NameChange(event){
        this.Name = event.target.value;
    }
    @track isShow = false;
    OnClick(event){
        this.isShow = true;
    }
}
