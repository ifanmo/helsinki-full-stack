const History = (props) => {
    return props.allClicks.length === 0 ? 
            (<div>
                the app is used by pressing the buttons
            </div>)
            :
            (<div>
                button press history: {props.allClicks.join(' ')}
            </div>)
        
}

export default History;