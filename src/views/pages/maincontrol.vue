<template>

   <div >

 

    {{ aircraftstatus }}
    <h5>RadioButton</h5>
                <div class="grid">
                  <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option1" name="option" value="dashboard" v-model="radioValue" />
                            <label for="option1">dashboard</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option1" name="option" value="imageupload" v-model="radioValue" />
                            <label for="option1">imageupload</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option1" name="option" value="pdfupload" v-model="radioValue" />
                            <label for="option1">pdfupload</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option2" name="option" value="addmanual" v-model="radioValue" />
                            <label for="option2">addmanual</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option2" name="option" value="addipd" v-model="radioValue" />
                            <label for="option2">addipd</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="detailmanual" v-model="radioValue" />
                            <label for="option3">detailmanual</label>
                        </div>
                    </div>
                     <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="addplboeing" v-model="radioValue" />
                            <label for="option3">addplboeing</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="addpl" v-model="radioValue" />
                            <label for="option3">addpl</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="detailpl" v-model="radioValue" />
                            <label for="option3">detailpl</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="schedule" v-model="radioValue" />
                            <label for="option3">schedule add</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="addsystem" v-model="radioValue" />
                            <label for="option3">system add</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="addfault" v-model="radioValue" />
                            <label for="option3">fault add </label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="addtool" v-model="radioValue" />
                            <label for="option3">equipment add</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="addconsumable" v-model="radioValue" />
                            <label for="option3">consumable add</label>
                        </div>
                    </div>
                    <div class="col-12 md:col-4">
                        <div class="field-radiobutton mb-0">
                            <RadioButton id="option3" name="option" value="updateprofile" v-model="radioValue" />
                            <label for="option3">update profile</label>
                        </div>
                    </div>
                </div>





<Button @click="clearauth()" label="clear auth"></Button>
<h1>you are updating  {{ aircraftstatus }}</h1>
   
    <div v-if="radioValue=='imageupload'">
    <ProgressBar  :value="value"></ProgressBar>
    <FileUpload name="demo[]" @uploader="onUpload" :multiple="true" accept="image/*" :maxFileSize="1000000" customUpload />
    <Textarea v-model="imagecontrol"  placeholder="imagecontrol" :autoResize="true" rows="1" cols="12" />
    <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
            </div>
    <br/>
    
    <div  v-if="radioValue=='pdfupload'" class="text-center">
        <ProgressBar  :value="value"></ProgressBar>
       
      <div class="mt-4 flex text-sm leading-6 text-gray-600">
        <input
          ref="input"
          type="file"
          multiple
          name="file-upload"
          class="sr-only"
          @change="(e) => uploadpdf(e)"
        >
      </div>
    </div>
 <br/>
 <div v-if="radioValue=='dashboard'">
        <h1>dashboard</h1>
               
                        <Textarea v-model="notificationone"  placeholder="notificationone" :autoResize="true" rows="1" cols="30" />
                        <br/>
                     
                       <Textarea v-model="notificationtwo"  placeholder="notificationtwo" :autoResize="true" rows="1" cols="30" />
                       <br/>
                <Textarea v-model="notificationthree"  placeholder="notificationthree" :autoResize="true" rows="1" cols="30" />
   
                <br/>

                <Textarea v-model="notificationfour"  placeholder="notificationfour" :autoResize="true" rows="1" cols="30" />
                
              
   
                <br/>
                <Button @click="adddashboard()" label="addnotification" raised class="mb-2 mr-2" />
                <Button @click="getdashboard()" label="getnotification" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
              
            </div>
    <div v-if="radioValue=='addmanual'">
        <h1>manual</h1>
                <h3>total {{ this.lastdata }}</h3> 
                        <Textarea v-model="arrayhead"  placeholder="arrayhead" :autoResize="true" rows="1" cols="30" />
                     
                       <Textarea v-model="input6"  placeholder="title" :autoResize="true" rows="1" cols="30" />
           
                <Textarea v-model="input1"  placeholder="search data logic" :autoResize="true" rows="1" cols="30" />
   


                <Textarea v-model="input2"  placeholder="discription" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="input3"  placeholder="amm link" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="input4"  placeholder="voice link" :autoResize="true" rows="1" cols="30" />
               
                  <Textarea v-model="pdflink"  placeholder="pdflink" :autoResize="true" rows="1" cols="30" />
   
                <br/>
                <Button @click="adddata()" label="send" raised class="mb-2 mr-2" />
                <Button @click="getdoc()" label="getdoc" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
            </div>
                
            <div v-if="radioValue=='updateprofile'">
        <h1>you are updating profile </h1>
        <Textarea v-model="profilename"  placeholder="profilename" :autoResize="true" rows="1" cols="30" />
                     
                     <Textarea v-model="photourl"  placeholder="photourl" :autoResize="true" rows="1" cols="30" />
         
        <Button @click="updateProfile(profilename,photourl)" label="update profile" raised class="mb-2 mr-2" />
            </div>
                <br/>
                <div v-if="radioValue=='addipd'">
                
        <h1>ipd</h1>
                <h3>total {{ this.lastpldata }}</h3> 
                       
                       <Textarea v-model="input6"  placeholder="head title remember to put partno" :autoResize="true" rows="1" cols="30" />
           
                <Textarea v-model="input1"  placeholder="ipd title to be searched" :autoResize="true" rows="1" cols="30" />
   


                <Textarea v-model="input2"  placeholder="short discription" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="input3"  placeholder="mipd link" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="input4"  placeholder="discription detail" :autoResize="true" rows="1" cols="30" />
               
                <Textarea v-model="input5"  placeholder="sd link this means image" :autoResize="true" rows="1" cols="30" />
                <Textarea v-model="arrayhead"  placeholder="specificid" :autoResize="true" rows="1" cols="30" />
                <Textarea v-model="pdflink"  placeholder="pdflink" :autoResize="true" rows="1" cols="30" />
   
                <br/>
                <Button @click="addipd()" label="send" raised class="mb-2 mr-2" />
                <Button @click="getipd()" label="getdoc" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
            </div>
            <br/>
                <div v-if="radioValue=='detailmanual'">

                  <Textarea v-model="arrayhead"  placeholder="specificid" :autoResize="true" rows="1" cols="30" />
                <h1>warning and caution</h1>
                <Textarea v-model="warning1"  placeholder="warning 1" :autoResize="true" rows="5" cols="30" />
                <Textarea v-model="warning2"  placeholder="warning 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="warning3"  placeholder="warning 3" :autoResize="true" rows="5" cols="30" />
                <br/>
                <h1>pretask</h1>
                <Textarea v-model="pretask1"  placeholder="pretask 1" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pretask2"  placeholder="pretask 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pretask3"  placeholder="pretask 3" :autoResize="true" rows="5" cols="30" />
               
                <Textarea v-model="pretask4"  placeholder="pretask 4" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pretask5"  placeholder="pretask 5" :autoResize="true" rows="5" cols="30" />
                <br/>
                <h1>procedure</h1>
                <Textarea v-model="procedure1"  placeholder="procedure 1" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="procedure2"  placeholder="procedure 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="procedure3"  placeholder="procedure 3" :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="procedure4"  placeholder="procedure 4" :autoResize="true" rows="5" cols="30" />
                <Textarea v-model="procedure5"  placeholder="procedure 5" :autoResize="true" rows="5" cols="30" />
                <br/>
                <h1>Tools</h1>
                <Textarea v-model="tools1"  placeholder="tools 1" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="tools2"  placeholder="tools 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="tools3"  placeholder="tools 3" :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="tools4"  placeholder="tools 4" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="tools5"  placeholder="tools 5" :autoResize="true" rows="5" cols="30" />
                <br/>
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <Button @click="createdocument()" label="createdocument" raised class="mb-2 mr-2" />
                <Button @click="getdocument()" label="getdocument" raised class="mb-2 mr-2" />


                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
            </div>
               <div v-if="radioValue=='addplboeing'">
                <h1>pl boeing</h1>
                <h3>total {{ this.lastpldata }}</h3> 
                <Textarea v-model="pl1"  placeholder="plname" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="pl2"  placeholder="pltitle" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl3"  placeholder="plamm" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl6"  placeholder="discription" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="pl4"  placeholder="voice link" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl5"  placeholder="plid" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pltobesigned"  placeholder="ptobesigned" :autoResize="true" rows="5" cols="30" />
                <br/>
                <Button @click="fetchplboeing()" label="fetchpl" raised class="mb-2 mr-2" />
                <Button @click="updateplboeing()" label="updatepl" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
               
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>

            </div>

                 <div v-if="radioValue=='addpl'">
                <h1>pl</h1>
                <h3>total {{ this.lastpldata }}</h3> 
                <Textarea v-model="pl1"  placeholder="plname" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="pl2"  placeholder="pltitle" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl3"  placeholder="plamm" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl6"  placeholder="discription" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="pl4"  placeholder="voice link" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl5"  placeholder="plid" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pltobesigned"  placeholder="ptobesigned" :autoResize="true" rows="5" cols="30" />
                <br/>
                <Button @click="fetchpl()" label="fetchpl" raised class="mb-2 mr-2" />
                <Button @click="updatepl()" label="updatepl" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
               
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>

            </div>
            <div v-if="radioValue=='addsystem'">
                <h1>System</h1>
             
                
                <h3>total {{ this.lastpldata }}</h3> 
                        <Textarea v-model="arrayhead"  placeholder="arrayhead" :autoResize="true" rows="1" cols="30" />
                     
                       <Textarea v-model="input6"  placeholder="head title remember to put partno" :autoResize="true" rows="1" cols="30" />
           
                <Textarea v-model="input1"  placeholder="ipd title to be searched" :autoResize="true" rows="1" cols="30" />
   


                <Textarea v-model="input2"  placeholder="short discription" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="input3"  placeholder="sd chapter link" :autoResize="true" rows="1" cols="30" />
                
                <Textarea v-model="input4"  placeholder="discription detail" :autoResize="true" rows="1" cols="30" />
               
                <Textarea v-model="input5"  placeholder="voice" :autoResize="true" rows="1" cols="30" />
                <Textarea v-model="arrayhead"  placeholder="specificid" :autoResize="true" rows="1" cols="30" />
                <Textarea v-model="pdflink"  placeholder="pdflink" :autoResize="true" rows="1" cols="30" />
   
                <br/>
                <Button @click="updatesystem()" label="send" raised class="mb-2 mr-2" />
                <Button @click="fetchsystem()" label="getdoc" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
            </div>
             <div v-if="radioValue=='addfault'">
                <h1>Fault</h1>
                <h3>total {{ this.lastpldata }}</h3> 
                <Textarea v-model="pl1"  placeholder="fault name" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="pl2"  placeholder="fault title contains search value" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl3"  placeholder="fautdescription" :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="pl4"  placeholder="plsd" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl5"  placeholder="plid" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pltobesigned"  placeholder="fault dialog" :autoResize="true" rows="5" cols="30" />
                <br/>
                <Button @click="fetchfault()" label="fetchpl" raised class="mb-2 mr-2" />
                <Button @click="updatefault()" label="updatepl" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
               
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>

            </div> <div v-if="radioValue=='addtool'">
                <h1>Equipment</h1>
                <h3>total {{ this.lastpldata }}</h3> 
                <Textarea v-model="pl1"  placeholder="toolname" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="pl2"  placeholder="tool title contains search value" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl3"  placeholder="tool description " :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="pl4"  placeholder="tool image link" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl5"  placeholder="plid" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pltobesigned"  placeholder="how to use tool" :autoResize="true" rows="5" cols="30" />
                <br/>
                <Button @click="fetchequipment()" label="fetchpl" raised class="mb-2 mr-2" />
                <Button @click="updateequipment()" label="updatepl" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
               
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>

            </div>
            <div v-if="radioValue=='addconsumable'">
                <h1>consumable</h1>
                <h3>total {{ this.lastpldata }}</h3> 
                <Textarea v-model="pl1"  placeholder="toolname" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="pl2"  placeholder="tool title contains search value" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl3"  placeholder="tool description " :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="pl4"  placeholder="tool image link" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pl5"  placeholder="plid" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pltobesigned"  placeholder="how to use tool" :autoResize="true" rows="5" cols="30" />
                <br/>
                <Button @click="fetcheconsumable()" label="fetchpl" raised class="mb-2 mr-2" />
                <Button @click="updateconsumable()" label="updatepl" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
               
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>

            </div>
                <div v-if="radioValue=='detailpl'">
                <h1>warning and caution for pl</h1>
                <Textarea v-model="warningpl1"  placeholder="warning pl 1" :autoResize="true" rows="5" cols="30" />
                <Textarea v-model="warningpl2"  placeholder="warning pl 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="warningpl3"  placeholder="warning pl 3" :autoResize="true" rows="5" cols="30" />
                <br/>
                <h1>pretask for pl</h1>
                <Textarea v-model="pretaskpl1"  placeholder="pretask 1" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pretaskpl2"  placeholder="pretask 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pretaskpl3"  placeholder="pretask 3" :autoResize="true" rows="5" cols="30" />
               
                <Textarea v-model="pretaskpl4"  placeholder="pretask 4" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="pretaskpl5"  placeholder="pretask 5" :autoResize="true" rows="5" cols="30" />
                <br/>
                <h1>Tools pl</h1>
                <Textarea v-model="toolspl1"  placeholder="tools 1" :autoResize="true" rows="5" cols="30" />
               <Textarea v-model="toolspl2"  placeholder="tools 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="toolspl3"  placeholder="tools 3" :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="toolspl4"  placeholder="tools 4" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="toolspl5"  placeholder="tools 5" :autoResize="true" rows="5" cols="30" />
                <br/>

                <h1>procedure pl</h1>
                <Textarea v-model="procedurepl1"  placeholder="procedure 1" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="procedurepl2"  placeholder="procedure 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="procedurepl3"  placeholder="procedure 3" :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="procedurepl4"  placeholder="procedure 4" :autoResize="true" rows="5" cols="30" />
                <Textarea v-model="procedurepl5"  placeholder="procedure 5" :autoResize="true" rows="5" cols="30" />
                <br/>

                <h1>discussion pl</h1>
                <Textarea v-model="discussionpl1"  placeholder="procedure 1" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="discussionpl2"  placeholder="procedure 2" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="discussionpl3"  placeholder="procedure 3" :autoResize="true" rows="5" cols="30" />
                
                <Textarea v-model="discussionpl4"  placeholder="procedure 4" :autoResize="true" rows="5" cols="30" />
                <Textarea v-model="discussionpl5"  placeholder="procedure 5" :autoResize="true" rows="5" cols="30" />
                <br/>

                <Button @click="detailpl()" label="senddetailpl" raised class="mb-2 mr-2" />
                <Button @click="getdetailpl()" label="getdetailpl" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
                <p> {{ this.holderstatus }}</p>
                    <Toast/>
                </div>

                <div v-if="radioValue=='schedule'">
                  <h1>total schedule {{ lastschedule }}</h1>
                <h1>add schedule</h1>
                <Textarea v-model="name"  placeholder="name" :autoResize="true" rows="5" cols="30"  />
                <Textarea v-model="tsfn"  placeholder="tsfn" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="model"  placeholder="model" :autoResize="true" rows="5" cols="30" />
                <br/>
                
                <Textarea v-model="arrives"  placeholder="arrives" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="departure"  placeholder="departure" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="maintainx"  placeholder="maintainx" :autoResize="true" rows="5" cols="30" />
                 <Textarea v-model="scheduleid"  placeholder="scheduleid" :autoResize="true" rows="5" cols="30" />
               
                <Button @click="updateschedule()" label="update schedule" raised class="mb-2 mr-2" />
                <Button @click="loadtsfn()" label="loadtsfn" raised class="mb-2 mr-2" />
               {{ tsfn }} {{ tsfndata }}
                <Button @click="getschedule()" label="fetch schedule" raised class="mb-2 mr-2" />
                <Button @click="clear()" label="clear" raised class="mb-2 mr-2" />
                <Button @click="deleteschedule()" label="delete schedule with this id" raised class="mb-2 mr-2" />
                <transition-group name="p-message" tag="div">
                    <Message v-for="msg of message" :severity="msg.severity" :key="msg.content">{{ msg.content }}</Message>
                </transition-group>
                <p> {{ this.holderstatus }}</p>
                   
                </div>
            </div>
    </template>
    
    <script>
    
    import db from './firebase.js'
    import { collection,getDocs,doc,getDoc,addDoc,updateDoc, query, where, onSnapshot,setDoc,deleteField} from "firebase/firestore";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { getAuth, isSignInWithEmailLink,onAuthStateChanged, signInWithEmailLink,signInWithEmailAndPassword ,updateProfile} from "firebase/auth";
import { useToast } from 'primevue/usetoast';


    export default {
    
   async created (){
   this.checkAuthentication()
   
   this.fetchschedule()
    },
    
   
    methods :{
      showtoast(){
        console.log('show toast clicked')
        this.toast.add({ severity: 'success', summary: 'Succefull', detail: '', life: 3000 });

      },
      showerrortoast(a){
        console.log('show toast clicked')
        this.toast.add({ severity: 'error', summary: a, detail: '', life: 3000 });

      },
      async loadtsfn(){

        this.holderstatus=''
        try {

const docRef = doc(db, "data","auth");
const docSnap = await getDoc(docRef);

if (docSnap.exists()) {
//this.lastpldata=parseInt(docSnap.data().lastpldata)
    this.tsfndata=docSnap.data()[this.tsfn];

    


  
    this.holderstatus="fetched pl data"
  //  this.addMessage('success')
  
} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
this.showerrortoast("no such document")
this.holderstatus="no such data"
}

      }catch(error){
this.showerrortoast(error)
        this.holderstatus=error  
      }
    },
      
      async getschedule(){
this.holderstatus=''
        try {

const docRef = doc(db, "data","maintainx");
const docSnap = await getDoc(docRef);
   this.lastschedule=docSnap.data().length
if (docSnap.exists() && parseInt(this.scheduleid)) {
//this.lastpldata=parseInt(docSnap.data().lastpldata)
    this.name=docSnap.data()[parseInt(this.scheduleid)][0];
    this.tsfn=docSnap.data()[parseInt(this.scheduleid)][1];
    this.model=docSnap.data()[parseInt(this.scheduleid)][2];
    this.arrives=docSnap.data()[parseInt(this.scheduleid)][3];
    this.departure=docSnap.data()[parseInt(this.scheduleid)][4];
    this.maintainx=docSnap.data()[parseInt(this.scheduleid)][5];
    


  
    this.holderstatus="fetched pl data"
    this.showtoast()
   // this.addMessage('success')
} else {
// docSnap.data() will be undefined in this case
this.showerrortoast("no such document")
console.log("No such amm document!");
this.holderstatus="no such data"
}



} catch (error) {
this.showerrortoast(error)
   // this.addMessage(error)
this.holderstatus="error in the second"
}


      },
      

async  getdashboard(){

  try{
    const washingtonRef = doc(db, "data", "dashboard");
    const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
this.notificationone=docSnap.data().notificationone
this.notificationtwo=docSnap.data().notificationtwo
this.notificationthree=docSnap.data().notificationthree
this.notificationfour=docSnap.data().notificationfour

console.log("succefull"+this.notificationfour)
} else {
// docSnap.data() will be undefined in this case
console.log("No such document!");
}
// this.showtoast()
}catch(e){
  this.showerrortoast(e)
   this.holderstatus=e
}

  }  ,
    async  fetchschedule(){

      try{
        const washingtonRef = doc(db, "data", "auth");
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
  this.lastschedule=docSnap.data().lastschedule
  
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
 // this.showtoast()
    }catch(e){
      this.showerrortoast(e)
       this.holderstatus=e
    }

      }  ,
      async adddashboard(){

    try{

        const washingtonRef = doc(db, "data", "dashboard");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
          notificationone:this.notificationone,
          notificationtwo:this.notificationtwo,
          notificationthree:this.notificationthree,
          notificationfour:this.notificationfour
              });
 
     
  // this.addMessage('success')
   console.log("success fully updated")
    }catch(e){
       // this.addMessage('error')
       this.showerrortoast(e)
        this.holderstatus=e

    }
      


      },
      async updateschedule(){
        this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "maintainx");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.scheduleid]:[this.name,this.tsfn,this.arrives,this.departure,this.model,this.maintainx]
        });
 this.addtsfn()
      this.updatelastschedule()
  // this.addMessage('success')
   console.log("success fully updated")
    }catch(e){
       // this.addMessage('error')
       this.showerrortoast(e)
        this.holderstatus=e

    }
      


      },

      async addtsfn(){

        this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "auth");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.tsfn]:this.scheduleid
        });

      // this.updatelastschedule()
         this.showtoast()
    }catch(e){
       // this.addMessage('error')
       this.showerrortoast(e)
        this.holderstatus=e

    }
      


      },

      async deleteschedule(){

        try{

          const cityRef = doc(db, 'data', 'maintainx');

// Remove the 'capital' field from the document
await updateDoc(cityRef, {
  [this.scheduleid]:["","","","","",""]
      
});
this.showtoast()
//this.updatelastdelatedschedule()
        }catch(error){
          this.showerrortoast(error)
          //this.addMessage('error')
          this.holderstatus=this.error
        }
        
      
      },

      async deletetasklink(){

        try{

const cityRef = doc(db, 'data', 'auth');

// Remove the 'capital' field from the document
await updateDoc(cityRef, {
[this.tsfn]:deleteField()

});
//this.updatelastdelatedschedule()
}catch(error){

this.addMessage('error')
this.holderstatus=this.error
}


      },

      async updatelastdelatedschedule(){
        try{

const washingtonRef = doc(db, "data", "auth");



await updateDoc(washingtonRef,{
lastschedule:this.lastschedule-1
})
this.lastschedule=this.scheduleid-1


this.holderstatus=this.success
this.addMessage('success')
}catch(e){
this.addMessage('error')
this.holderstatus=this.error

}

      },

      async updatelastschedule(){

    try{

        const washingtonRef = doc(db, "data", "auth");
        
    
        if(parseInt(this.scheduleid)<=parseInt(this.lastschedule)){

}else{
  await updateDoc(washingtonRef,{
    lastschedule:this.scheduleid,
   
  })
this.lastschedule=this.scheduleid
}
       
    this.holderstatus=this.success
    this.addMessage('success')
    }catch(e){
        this.addMessage('error')
        this.holderstatus=this.error

    }
      


      },

        checkAuthentication(){
            const auth = getAuth();
            const user = auth.currentUser;
if (user !== null) {
  // The user object has basic properties such as display name, email, etc.


   if(user.email=='dawit@gmail.com'){

   }else{
    this.showError()
    this.$router.push('/')
   }
}else{
    this.showError()
    this.$router.push('/')
}
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    this.isLoggedIn=true
    this.aircrafttype()


    // ...
  } else {
    // User is signed out
    // ...
    this.isLoggedIn=false
    this.$router.replace('/pages/login2')
  }
});
        },

       updateProfile(profilename,photourl){
            const auth = getAuth();
         
            updateProfile(auth.currentUser, {
  displayName:profilename, photoURL: photourl
}).then(() => {
  // Profile updated!
  // ...
  console.log("success")
}).catch((error) => {
  // An error occurred
  // ...
  console.log("fail")
});
        },
           
        
        async  pdflocation(a,b){

        const washingtonRef = doc(db, "data", this.aircraftstatus+"pdf");
    
    
        // Set the "capital" field of the city 'DC'
        try{
            await updateDoc(washingtonRef, {
          [b]:a
           
        });
  console.log("success")
  navigator.clipboard.writeText(a)
        this.toast.add({ severity: 'info', summary:"pdf location copied", detail: '', life: 3000 });

  this.addMessage('success')
        }catch(error){
            this.addMessage('error')
console.log(error)
        }
        },
      async  imagelocation(a,b){

        const washingtonRef = doc(db, "data", "plimages");
    
    
        // Set the "capital" field of the city 'DC'
        try{
            await updateDoc(washingtonRef, {
          ["value"+this.imagecontrol]:a
           
        });
  console.log("success")
  this.addMessage('success')
        }catch(error){
            this.addMessage('error')
console.log(error)
        }
        },
         addMessage(type){
    if (type === 'success') {
        this.message = [{ severity: 'success', detail: 'Success Message', content: 'success'}];
    } else if (type === 'info') {
        this.message = [{ severity: 'info', detail: 'Info Message', content: 'PrimeVue rocks'}];
    } else if (type === 'warn') {
        this.message = [{ severity: 'warn', detail: 'Warn Message', content: 'There are unsaved changes' }];
    } else if (type === 'error') {
        this.message = [{ severity: 'error', detail: 'Error Message', content: 'fail'}];
    }
},
        async clearauth(){
            const washingtonRef = doc(db, "data", "auth");
        console.log("clearauth called")
    
        // Set the "capital" field of the city 'DC'
        try{
            await updateDoc(washingtonRef, {
           status:false
           
        });
  console.log("success")
  this.auth=false;
        }catch(error){
console.log(error)
        }
       
        },
        async checkauth(){
      /** 
            this.auth=false;
            try{
        const washingtonRef = doc(db, "data", "auth");
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
    this.authcheck=false;
    if(docSnap.data().status==true){
        this.auth=true;
    }
 else if(this.username==docSnap.data().username && this.password== docSnap.data().password){
console.log("got to setauth true")
  this.authcheck=true;
 }else{

console.log("not equal to authenticate")
 }
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
  if(this.authcheck==true){
    this.setauth(true)
  }
    }catch(e){
       this.holderstatus=e
    }
*/
        },
        async setauth(a){
            const washingtonRef = doc(db, "data", "auth");
        console.log("setauth called")
    
        // Set the "capital" field of the city 'DC'
        try{
            await updateDoc(washingtonRef, {
           status:a
           
        });
  console.log("success")
  this.auth=true;
        }catch(error){
console.log(error)
        }
       


        },
        signpl(){

navigator.clipboard.writeText(this.pltobesigned)
        },
async aircrafttype(){
    try{
        const washingtonRef = doc(db, "data", "users");
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
  this.aircraftstatus=docSnap.data().dawit
  this.fetchdata()
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
  
    }catch(e){
       this.holderstatus=e
    }
},

async fetchsystem(){

  this.holderstatus="";

 

try {

    const docRef = doc(db, "data", "system-"+this.aircraftstatus);
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.arrayhead)) {
  this.lastpldata=parseInt(docSnap.data().lastdata)
  console.log("Document data: fff", docSnap.data()[parseInt(this.arrayhead)]);
  this.input1=docSnap.data()[parseInt(this.arrayhead)][0];
  this.input6=docSnap.data()[parseInt(this.arrayhead)][1];
  this.input2=docSnap.data()[parseInt(this.arrayhead)][2];
  this.input3=docSnap.data()[parseInt(this.arrayhead)][3];
  this.input4=docSnap.data()[parseInt(this.arrayhead)][4];
  this.input5=docSnap.data()[parseInt(this.arrayhead)][5];
  this.input7=docSnap.data()[parseInt(this.arrayhead)][6];
  this.pdflink=docSnap.data()[parseInt(this.arrayhead)][7];

} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}

    this.holderstatus="clicked"
    
} catch (error) {
    
    this.holderstatus="error in the first"
}

// below is for each respective data of amm procedure




///////////





},
async fetchplboeing(){

    try {

const docRef = doc(db, "data","plboeing");
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.pl5)) {
this.lastpldata=parseInt(docSnap.data().lastpldata)
    this.pl1=docSnap.data()[parseInt(this.pl5)][0];
    this.pl2=docSnap.data()[parseInt(this.pl5)][1];
    this.pl3=docSnap.data()[parseInt(this.pl5)][2];
    this.pl4=docSnap.data()[parseInt(this.pl5)][3];
    this.pl6=docSnap.data()[parseInt(this.pl5)][6];
    
    this.pltobesigned=docSnap.data()[parseInt(this.pl5)][5];
    
 console.log("pld data is "+docSnap.data()[parseInt(this.pl5)][5])

 console.log("this tobesigned holds"+this.tobesigned)    
    this.holderstatus="fetched pl data"
    this.addMessage('success')
} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
this.holderstatus="no such data"
}



} catch (error) {

    this.addMessage('error')
this.holderstatus="error in the second"
}


},
async fetchpl(){

    try {

const docRef = doc(db, "data","pl");
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.pl5)) {
this.lastpldata=parseInt(docSnap.data().lastpldata)
    this.pl1=docSnap.data()[parseInt(this.pl5)][0];
    this.pl2=docSnap.data()[parseInt(this.pl5)][1];
    this.pl3=docSnap.data()[parseInt(this.pl5)][2];
    this.pl4=docSnap.data()[parseInt(this.pl5)][3];
    this.pl6=docSnap.data()[parseInt(this.pl5)][6];
    
    this.pltobesigned=docSnap.data()[parseInt(this.pl5)][5];
    
 console.log("pld data is "+docSnap.data()[parseInt(this.pl5)][5])

 console.log("this tobesigned holds"+this.tobesigned)    
    this.holderstatus="fetched pl data"
    this.addMessage('success')
} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
this.holderstatus="no such data"
}



} catch (error) {

    this.addMessage('error')
this.holderstatus="error in the second"
}


},
async fetchequipment(){

try {

const docRef = doc(db, "data","airbustools");
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.pl5)) {
this.lastpldata=parseInt(docSnap.data().lastequipmentdata)
this.pl1=docSnap.data()[parseInt(this.pl5)][0];
this.pl2=docSnap.data()[parseInt(this.pl5)][1];
this.pl3=docSnap.data()[parseInt(this.pl5)][2];
this.pl4=docSnap.data()[parseInt(this.pl5)][3];
this.pltobesigned=docSnap.data()[parseInt(this.pl5)][5];

console.log("pld data is "+docSnap.data()[parseInt(this.pl5)][5])

console.log("this tobesigned holds"+this.tobesigned)    
this.holderstatus="fetched pl data"
this.addMessage('success')
} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
this.holderstatus="no such data"
}



} catch (error) {

this.addMessage('error')
this.holderstatus="error in the second"
}


},
async fetcheconsumable(){

try {

const docRef = doc(db, "data","consumables");
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.pl5)) {
this.lastpldata=parseInt(docSnap.data().lastequipmentdata)
this.pl1=docSnap.data()[parseInt(this.pl5)][0];
this.pl2=docSnap.data()[parseInt(this.pl5)][1];
this.pl3=docSnap.data()[parseInt(this.pl5)][2];
this.pl4=docSnap.data()[parseInt(this.pl5)][3];
this.pltobesigned=docSnap.data()[parseInt(this.pl5)][5];

console.log("pld data is "+docSnap.data()[parseInt(this.pl5)][5])

console.log("this tobesigned holds"+this.tobesigned)    
this.holderstatus="fetched pl data"
this.addMessage('success')
} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
this.holderstatus="no such data"
}



} catch (error) {

this.addMessage('error')
this.holderstatus="error in the second"
}


},
async fetchfault(){

try {

const docRef = doc(db, "data","airbusfault");
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.pl5)) {
this.lastpldata=parseInt(docSnap.data().lastfaultdata)
this.pl1=docSnap.data()[parseInt(this.pl5)][0];
this.pl2=docSnap.data()[parseInt(this.pl5)][1];
this.pl3=docSnap.data()[parseInt(this.pl5)][2];
this.pl4=docSnap.data()[parseInt(this.pl5)][3];
this.pltobesigned=docSnap.data()[parseInt(this.pl5)][5];

console.log("pld data is "+docSnap.data()[parseInt(this.pl5)][5])

console.log("this tobesigned holds"+this.tobesigned)    
this.holderstatus="fetched pl data"
this.addMessage('success')
} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
this.holderstatus="no such data"
}



} catch (error) {

this.addMessage(error)
this.holderstatus="error in the second"
}


},
async uploadpdf(e){
console.log("pdf file upload called iwth values "+e.target.files[0].name)
this.uploading=true;
    this.value=0;

const storage = getStorage();
const storageRef = ref(storage, this.aircraftstatus+'/'+e.target.files[0].name);

// Upload the file and metadata
try{
const uploadTask = uploadBytesResumable(storageRef, e.target.files[0]);



uploadTask.on('state_changed',
  (snapshot) => {
    // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    this.value=progress
    console.log('Upload is ' + progress + '% done');
    switch (snapshot.state) {
      case 'paused':
        console.log('Upload is paused');
        break;
      case 'running':
        console.log('Upload is running');
        break;
    }
  }, 
  (error) => {
    // A full list of error codes is available at
    // https://firebase.google.com/docs/storage/web/handle-errors
    switch (error.code) {
      case 'storage/unauthorized':
        // User doesn't have permission to access the object
        break;
      case 'storage/canceled':
        // User canceled the upload
        break;

      // ...

      case 'storage/unknown':
        // Unknown error occurred, inspect error.serverResponse
        break;
    }
  }, 
  () => {
    // Upload completed successfully, now we can get the download URL
    getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
      console.log('File available at', downloadURL);
      this.pdflocation(downloadURL,e.target.files[0].name)
    });
  }
)
}catch(error){
console.log(error)
}
this.uploading=false
},
onUpload(event){
    this.uploading=true;
    this.value=0;
console.log(event.files[0])
const storage = getStorage();
const storageRef = ref(storage, 'images/'+event.files[0].name);

// Upload the file and metadata
try{
const uploadTask = uploadBytesResumable(storageRef, event.files[0]);



uploadTask.on('state_changed',
  (snapshot) => {
    // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
    this.value=progress
    console.log('Upload is ' + progress + '% done');
    switch (snapshot.state) {
      case 'paused':
        console.log('Upload is paused');
        break;
      case 'running':
        console.log('Upload is running');
        break;
    }
  }, 
  (error) => {
    // A full list of error codes is available at
    // https://firebase.google.com/docs/storage/web/handle-errors
    switch (error.code) {
      case 'storage/unauthorized':
        // User doesn't have permission to access the object
        break;
      case 'storage/canceled':
        // User canceled the upload
        break;

      // ...

      case 'storage/unknown':
        // Unknown error occurred, inspect error.serverResponse
        break;
    }
  }, 
  () => {
    // Upload completed successfully, now we can get the download URL
    getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
      console.log('File available at', downloadURL);
      this.imagelocation(downloadURL)
    });
  }
)
}catch(error){
console.log(error)
}
this.uploading=false
},

async updateplboeing(){

    this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "plboeing");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.pl5]:[this.pl1,this.pl2,this.pl3,this.pl4,this.pl5,this.pltobesigned,this.pl6]
        });

        if(parseInt(this.pl5)<=parseInt(this.lastpldata)){

        }else{
            await updateDoc(washingtonRef, {
           lastpldata:this.pl5
        });
        this.lastpldata=this.pl5
        }
       
    this.holderstatus=this.success
    this.addMessage('success')
    }catch(e){
        this.addMessage('error')
        this.holderstatus=this.error

    }
      





               },
async updatepl(){

    this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "pl");
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.pl5]:[this.pl1,this.pl2,this.pl3,this.pl4,this.pl5,this.pltobesigned,this.pl6]
        });

        if(parseInt(this.pl5)<=parseInt(this.lastpldata)){

        }else{
            await updateDoc(washingtonRef, {
           lastpldata:this.pl5
        });
        this.lastpldata=this.pl5
        }
       
    this.holderstatus=this.success
    this.addMessage('success')
    }catch(e){
        this.addMessage('error')
        this.holderstatus=this.error

    }
      





               },
               async updateequipment(){

this.holderstatus="";
try{

    const washingtonRef = doc(db, "data", "airbustools");
    

    // Set the "capital" field of the city 'DC'
    await updateDoc(washingtonRef, {
       [this.pl5]:[this.pl1,this.pl2,this.pl3,this.pl4,this.pl5,this.pltobesigned]
    });

    if(parseInt(this.pl5)<=parseInt(this.lastpldata)){

    }else{
        await updateDoc(washingtonRef, {
       lastequipmentdata:this.pl5
    });
    this.lastpldata=this.pl5
    }
   
this.holderstatus=this.success
this.addMessage('success')
}catch(e){
    this.addMessage('error')
    this.holderstatus=this.error

}
  





           },
           
               async updateconsumable(){

this.holderstatus="";
try{

    const washingtonRef = doc(db, "data", "consumables");
    

    // Set the "capital" field of the city 'DC'
    await updateDoc(washingtonRef, {
       [this.pl5]:[this.pl1,this.pl2,this.pl3,this.pl4,this.pl5,this.pltobesigned]
    });

    if(parseInt(this.pl5)<=parseInt(this.lastpldata)){

    }else{
        await updateDoc(washingtonRef, {
       lastequipmentdata:this.pl5
    });
    this.lastpldata=this.pl5
    }
   
this.holderstatus=this.success
this.addMessage('success')
}catch(e){
    this.addMessage('error')
    this.holderstatus=this.error

}
  





           },
               async updatefault(){

this.holderstatus="";
try{

    const washingtonRef = doc(db, "data", "airbusfault");
    

    // Set the "capital" field of the city 'DC'
    await updateDoc(washingtonRef, {
       [this.pl5]:[this.pl1,this.pl2,this.pl3,this.pl4,this.pl5,this.pltobesigned]
    });

    if(parseInt(this.pl5)<=parseInt(this.lastpldata)){

    }else{
        await updateDoc(washingtonRef, {
       lastfaultdata:this.pl5
    });
    this.lastpldata=this.pl5
    }
   
this.holderstatus=this.success
this.addMessage('success')
}catch(e){
    this.addMessage('error')
    this.holderstatus=this.error

}
  





           },

               async updatesystem(){

                this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "system-"+this.aircraftstatus);
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.arrayhead]:[this.input1,this.input6,this.input2,this.input3,this.input4,this.input5,this.arrayhead,this.pdflink]
        });
            console.log("array head caled by "+this.arrayhead)
        if(parseInt(this.arrayhead)<=parseInt(this.lastpldata)){

        }else{
            await updateDoc(washingtonRef, {
           lastdata:this.arrayhead
        });
        this.lastpldata=this.arrayhead
        }
       
    this.holderstatus=this.success
    this.addMessage('success')
    }catch(e){
        
        this.holderstatus=this.error
        this.addMessage('error')
    }
      

           },



   async fetchdata(){
    try{
        const washingtonRef = doc(db, "data", "majorholder-"+this.aircraftstatus);
        const docSnap = await getDoc(washingtonRef);

if (docSnap.exists()) {
  this.lastdata=docSnap.data().lastdata
  this.lastdatatemp=parseInt(this.lastdata)
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
  
    }catch(e){
       this.holderstatus=e
    }
    
    },
    
        clear(){
          this.systemimagelink="",
          this.notificationone="",
          this.notificationtwo="",
          this.notificationthree="",

          this.notificationfour="",
            this.name="",
            this.scheduleid="",
            this.arrives="",
            this.maintainx="",
            this.departure="",
            this.model="",
            this.pltobesigned="";
            this.warningpl1="";
            this.warningpl2="";
            this.warningpl3="";
            this.pretaskpl1="";
            this.pretaskpl2="";
            this.pretaskpl3="";
            this.pretaskpl4="";
            this.pretaskpl5="";
            this.procedurepl1="";
            this.procedurepl2="";
            this.procedurepl3="";
            this.procedurepl4="";
            this.procedurepl5="";
            this.toolspl1="";
            this.toolspl2="";
            this.toolspl3="";
            this.toolspl4="";
            this.toolspl5="";
            this.discussionpl1="";
            this.discussionpl2="";
            this.discussionpl3="";
            this.discussionpl4="";
            this.discussionpl5="";
this.pl1="";
this.pl2="";
this.pl3="";
this.pl4="";
this.pl5="";
this.pl6="";
this.arrayhead="";
this.input1="";
this.input2="";
this.input3="";
this.input4="";
this.input5="";
this.input6="";
this.input7="";
this.warning1="";
this.warning2="";
this.warning3="";
this.pdflink="";
this.tools1="";
this.tools2="";
this.tools3="";
this.tools4="";
this.tools5="";
this.pretask1="";
this.pretask2="";
this.pretask3="";
this.pretask4="";
this.pretask5="";
this.procedure1="";
this.procedure2="";
this.procedure3="";
this.procedure4="";
this.procedure5="";





        },
    async createdocument(){
        this.holderstatus="";

        try {


   
        console.log(this.aircraftstatus + "/"+ this.arrayhead)
    
        // Set the "capital" field of the city 'DC'
        await setDoc(doc(db, "data/mmacontents/mmacontents-"+this.aircraftstatus, this.arrayhead), {
warning1:this.warning1,
warning2:this.warning2,
warning3:this.warning3,
tools1:this.tools1,
tools2:this.tools2,
tools3:this.tools3,
tools4:this.tools4,
tools5:this.tools5,
pretask1:this.pretask1,
pretask2:this.pretask2,
pretask3:this.pretask3,
pretask4:this.pretask4,
pretask5:this.pretask5,
procedure1:this.procedure1,
procedure2:this.procedure2,
procedure3:this.procedure3,
procedure4:this.procedure4,
procedure5:this.procedure5,
});
      this.holderstatus="it works "

            this.addMessage('success')
        } catch (error) {
            this.holderstatus=error
            this.addMessage('error')
        }

    },
    async detailpl(){
    this.holderstatus="";
        
        try {


   
       
    
        // Set the "capital" field of the city 'DC'
        await setDoc(doc(db, "data/pl/pldetail", this.pl5), {
warning1:this.warningpl1,
warning2:this.warningpl2,
warning3:this.warningpl3,
pretask1:this.pretaskpl1,
pretask2:this.pretaskpl2,
pretask3:this.pretaskpl3,
pretask4:this.pretaskpl4,
pretask5:this.pretaskpl5,
procedure1:this.procedurepl1,
procedure2:this.procedurepl2,
procedure3:this.procedurepl3,
procedure4:this.procedurepl4,
procedure5:this.procedurepl5,
tools1:this.toolspl1,
tools2:this.toolspl2,
tools3:this.toolspl3,
tools4:this.toolspl4,
tools5:this.toolspl5,
discussion1:this.discussionpl1,
discussion2:this.discussionpl2,
discussion3:this.discussionpl3,
discussion4:this.discussionpl4,
discussion5:this.discussionpl5,

});
      this.holderstatus="it works "

      this.addMessage('success')
        } catch (error) {
            this.addMessage('error')
            this.holderstatus=error
        }

    
    },
    async getdetailpl(){
console.log("function called")
        try {

const docRef = doc(db, "data","/pl/pldetail/", this.pl5);
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.pl5)) {
console.log("sucess in entering")
    this.warningpl1=docSnap.data().warning1;
    this.warningpl2=docSnap.data().warning2;
    this.warningpl3=docSnap.data().warning3;
    this.toolspl1=docSnap.data().tools1;
    this.toolspl2=docSnap.data().tools2;
    this.toolspl3=docSnap.data().tools3;
    this.toolspl4=docSnap.data().tools4;
    this.toolspl5=docSnap.data().tools5;
    this.procedurepl1=docSnap.data().procedure1;
    this.procedurepl2=docSnap.data().procedure2;
    this.procedurepl3=docSnap.data().procedure3;
    this.procedurepl4=docSnap.data().procedure4;
    this.procedurepl5=docSnap.data().procedure5;
    this.pretaskpl1=docSnap.data().pretask1;
    this.pretaskpl2=docSnap.data().pretask2;
    this.pretaskpl3=docSnap.data().pretask3;
    this.pretaskpl4=docSnap.data().pretask4;
    this.pretaskpl5=docSnap.data().pretask5;


    this.discussionpl1=docSnap.data().discussion1;
    this.discussionpl2=docSnap.data().discussion2;
    this.discussionpl3=docSnap.data().discussion3;
    this.discussionpl4=docSnap.data().discussion4;
    this.discussionpl5=docSnap.data().discussion5;

    

} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
}

this.holderstatus="fetched entire data"
this.addMessage('success')
} catch (error) {
    this.addMessage('error')
this.holderstatus="error in the second"
}



    },
    async getdocument(){
console.log("function called"+this.aircraftstatus)
        try {

const docRef = doc(db, "data/mmacontents/mmacontents-"+this.aircraftstatus, this.arrayhead);
const docSnap = await getDoc(docRef);

if (docSnap.exists() ) {
console.log("sucess in entering")
    this.warning1=docSnap.data().warning1;
    this.warning2=docSnap.data().warning2;
    this.warning3=docSnap.data().warning3;
    this.tools1=docSnap.data().tools1;
    this.tools2=docSnap.data().tools2;
    this.tools3=docSnap.data().tools3;
    this.tools4=docSnap.data().tools4;
    this.tools5=docSnap.data().tools5;
    this.procedure1=docSnap.data().procedure1;
    this.procedure2=docSnap.data().procedure2;
    this.procedure3=docSnap.data().procedure3;
    this.procedure4=docSnap.data().procedure4;
    this.procedure5=docSnap.data().procedure5;
    this.pretask1=docSnap.data().pretask1;
    this.pretask2=docSnap.data().pretask2;
    this.pretask3=docSnap.data().pretask3;
    this.pretask4=docSnap.data().pretask4;
    this.pretask5=docSnap.data().pretask5;



    

} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
}

this.holderstatus="fetched entire data"
this.addMessage('success')
} catch (error) {
    this.addMessage('error')
this.holderstatus="error in the second"
}



    },
    showError(){
            this.toast.add({ severity: 'error', summary: 'Access denied   ', detail: '', life: 3000 });

        },
    async getdoc(){
        this.holderstatus="";

 

try {

    const docRef = doc(db, "data", "majorholder-"+this.aircraftstatus);
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.arrayhead)) {
  console.log("Document data: fff", docSnap.data()[parseInt(this.arrayhead)]);
  this.input1=docSnap.data()[parseInt(this.arrayhead)][0];
  this.input6=docSnap.data()[parseInt(this.arrayhead)][1];
  this.input2=docSnap.data()[parseInt(this.arrayhead)][2];
  this.input3=docSnap.data()[parseInt(this.arrayhead)][3];
  this.input4=docSnap.data()[parseInt(this.arrayhead)][4];
  this.input5=docSnap.data()[parseInt(this.arrayhead)][5];
  this.input7=docSnap.data()[parseInt(this.arrayhead)][6];
  this.pdflink=docSnap.data()[parseInt(this.arrayhead)][7];

} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}

    this.holderstatus="clicked"
    
} catch (error) {
    
    this.holderstatus="error in the first"
}

// below is for each respective data of amm procedure

try {

const docRef = doc(db, "data","/mmacontents/mmacontents-"+this.aircraftstatus+"/", this.arrayhead);
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.arrayhead)) {

    this.warning1=docSnap.data().warning1;
    this.warning2=docSnap.data().warning2;
    this.warning3=docSnap.data().warning3;
    this.tools1=docSnap.data().tools1;
    this.tools2=docSnap.data().tools2;
    this.tools3=docSnap.data().tools3;
    this.tools4=docSnap.data().tools4;
    this.tools5=docSnap.data().tools5;
    this.procedure1=docSnap.data().procedure1;
    this.procedure2=docSnap.data().procedure2;
    this.procedure3=docSnap.data().procedure3;
    this.procedure4=docSnap.data().procedure4;
    this.procedure5=docSnap.data().procedure5;
    this.pretask1=docSnap.data().pretask1;
    this.pretask2=docSnap.data().pretask2;
    this.pretask3=docSnap.data().pretask3;
    this.pretask4=docSnap.data().pretask4;
    this.pretask5=docSnap.data().pretask5;

    

} else {
// docSnap.data() will be undefined in this case
console.log("No such amm document!");
}

this.holderstatus="fetched entire data"
this.addMessage('success')
} catch (error) {
    this.addMessage('error')
this.holderstatus="error in the second"
}



///////////



    },
        
    async getipd(){
        this.holderstatus="";

 

try {

    const docRef = doc(db, "data", "ipd-"+this.aircraftstatus);
const docSnap = await getDoc(docRef);

if (docSnap.exists() && parseInt(this.arrayhead)) {
  this.lastpldata=parseInt(docSnap.data().lastdata)
  console.log("Document data: fff", docSnap.data()[parseInt(this.arrayhead)]);
  this.input1=docSnap.data()[parseInt(this.arrayhead)][0];
  this.input6=docSnap.data()[parseInt(this.arrayhead)][1];
  this.input2=docSnap.data()[parseInt(this.arrayhead)][2];
  this.input3=docSnap.data()[parseInt(this.arrayhead)][3];
  this.input4=docSnap.data()[parseInt(this.arrayhead)][4];
  this.input5=docSnap.data()[parseInt(this.arrayhead)][5];
  this.input7=docSnap.data()[parseInt(this.arrayhead)][6];
  this.pdflink=docSnap.data()[parseInt(this.arrayhead)][7];

} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}

    this.holderstatus="clicked"
    
} catch (error) {
    
    this.holderstatus="error in the first"
}

// below is for each respective data of amm procedure




///////////



    },
    async adddata(){
        this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "majorholder-"+this.aircraftstatus);
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.arrayhead]:[this.input1,this.input6,this.input2,this.input3,this.input4,this.input5,this.arrayhead,this.pdflink]
        });

        if(parseInt(this.arrayhead)<=parseInt(this.lastdata)){

        }else{
            await updateDoc(washingtonRef, {
           lastdata:this.arrayhead
        });
        this.lastdata=this.arrayhead
        }
       
    this.holderstatus=this.success
    this.addMessage('success')
    }catch(e){
        
        this.holderstatus=this.error
        this.addMessage('error')
    }
      

 
    },
    
    async addipd(){
        this.holderstatus="";
    try{

        const washingtonRef = doc(db, "data", "ipd-"+this.aircraftstatus);
        
    
        // Set the "capital" field of the city 'DC'
        await updateDoc(washingtonRef, {
           [this.arrayhead]:[this.input1,this.input6,this.input2,this.input3,this.input4,this.input5,this.arrayhead,this.pdflink]
        });
            console.log("array head caled by "+this.arrayhead)
        if(parseInt(this.arrayhead)<=parseInt(this.lastpldata)){

        }else{
            await updateDoc(washingtonRef, {
           lastdata:this.arrayhead
        });
        this.lastpldata=this.arrayhead
        }
       
    this.holderstatus=this.success
    this.addMessage('success')
    }catch(e){
        
        this.holderstatus=this.error
        this.addMessage('error')
    }
      

 
    },
    },
    data(){
    
        return{
          profilename:"",
          photourl:"",
          systemimagelink:"",
          notificationone:"",
          notificationtwo:"",
          notificationthree:"",
          notificationfour:"",
          toast : useToast(),
            tsfndata:"",
            toast:useToast(),
            name:"",
            tsfn:"",
            model:"",
            arrives:"",
            departure:"",
            maintainx:"",
            scheduleid:"",
            lastmanualdata:0,
            radioValue:"addmanual",
            imagecontrol:"",
            uploading:true,
            value:0,
            message : [],
            username:"",
            password:"",
            auth:false,
            authcheck:false,
            pltobesigned:"",
            warningpl1:"",
            warningpl2:"",
            isLoggedIn:false,
            warningpl3:"",
            pretaskpl1:"",
            pretaskpl2:"",
            pretaskpl3:"",
            pretaskpl4:"",
            pretaskpl5:"",
            procedurepl1:"",
            procedurepl2:"",
            procedurepl3:"",
            procedurepl4:"",
            procedurepl5:"",
            toolspl1:"",
            toolspl2:"",
            toolspl3:"",
            toolspl4:"",
            toolspl5:"",
            discussionpl1:"",
            discussionpl2:"",
            discussionpl3:"",
            discussionpl4:"",
            discussionpl5:"",
            pl1:"",
            pl2:"",
            pl3:"",
            pl4:"",
            pl5:"",
            pl6:"",
            lastpldata:0,
            lastsystemdata:0,
            lastdatatemp:0,
            aircraftstatus:"",
            success:"success",
            error:"error",
            holderstatus:"",
            lastdata:0,
            tools1:"",
            tools2:"",
            tools3:"",
            tools4:"",
            tools5:"",
            pretask1:"",
            pretask2:"",
            pretask3:"",
            pretask4:"",
            pretask5:"",
            procedure1:"",
            procedure2:"",
            procedure3:"",
            procedure4:"",
            procedure5:"",
            input1:"",
            input2:"",
            input3:"",
            input4:"",
            input5:"",
            input6:"",
            pdflink:"",
            warning1:"",
            warning2:"",
            warning3:"",
            arrayhead:"",
            test:[],
            fruits:[{name:"love",age:"23"},{name:"dung",age:"24"},{name:"bang",age:"26"}],
            fruits2:{love:{name:"love",age:"23"},you:{name:"dung",age:"24"},very:{name:"bang",age:"26"}},
            finalholderarray:[],
            search:"",
            sizeofmatched:0
        }
    }
    
    
    }
    
    
    
    </script>